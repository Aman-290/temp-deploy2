import { useAuth } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { LoadingSVG } from "@/components/button/LoadingSVG";

interface IntegrationStatus {
    gmail: boolean;
    calendar: boolean;
}

export const Integrations = () => {
    const { userId } = useAuth();
    const [status, setStatus] = useState<IntegrationStatus>({
        gmail: false,
        calendar: false,
    });
    const [loading, setLoading] = useState(true);

    const fetchStatus = async () => {
        if (!userId) return;
        try {
            const res = await fetch(`http://localhost:8000/auth/status?user_id=${userId}`);
            const data = await res.json();
            setStatus(data);
        } catch (error) {
            console.error("Failed to fetch integration status", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatus();
        // Poll every 5 seconds to check for updates (e.g. after redirect back)
        const interval = setInterval(fetchStatus, 5000);
        return () => clearInterval(interval);
    }, [userId]);

    const handleConnect = (service: "gmail" | "calendar") => {
        if (!userId) return;
        // Redirect to backend auth
        window.location.href = `http://localhost:8000/${service}/auth?user_id=${userId}`;
    };

    const handleDisconnect = async (service: "gmail" | "calendar") => {
        if (!userId) return;
        if (!confirm(`Are you sure you want to disconnect ${service}?`)) return;

        try {
            await fetch(`http://localhost:8000/${service}/disconnect?user_id=${userId}`, {
                method: "DELETE",
            });
            fetchStatus();
        } catch (error) {
            console.error(`Failed to disconnect ${service}`, error);
        }
    };

    if (!userId) return null;

    return (
        <div className="flex flex-col gap-4 w-full p-4 bg-gray-900 rounded-lg border border-gray-800">
            <h3 className="text-white font-bold text-lg">Integrations</h3>

            {loading ? (
                <div className="flex justify-center p-4">
                    <LoadingSVG />
                </div>
            ) : (
                <>
                    {/* Gmail Integration */}
                    <div className="flex items-center justify-between p-3 bg-gray-800 rounded-md">
                        <div className="flex items-center gap-3">
                            <div className="text-2xl">📧</div>
                            <div>
                                <div className="text-white font-medium">Gmail</div>
                                <div className={`text-xs ${status.gmail ? "text-green-400" : "text-gray-400"}`}>
                                    {status.gmail ? "Connected" : "Not Connected"}
                                </div>
                            </div>
                        </div>
                        {status.gmail ? (
                            <button
                                onClick={() => handleDisconnect("gmail")}
                                className="px-3 py-1 text-xs bg-red-900/50 text-red-200 rounded hover:bg-red-900 transition-colors"
                            >
                                Disconnect
                            </button>
                        ) : (
                            <button
                                onClick={() => handleConnect("gmail")}
                                className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-500 transition-colors"
                            >
                                Connect
                            </button>
                        )}
                    </div>

                    {/* Calendar Integration */}
                    <div className="flex items-center justify-between p-3 bg-gray-800 rounded-md">
                        <div className="flex items-center gap-3">
                            <div className="text-2xl">📅</div>
                            <div>
                                <div className="text-white font-medium">Calendar</div>
                                <div className={`text-xs ${status.calendar ? "text-green-400" : "text-gray-400"}`}>
                                    {status.calendar ? "Connected" : "Not Connected"}
                                </div>
                            </div>
                        </div>
                        {status.calendar ? (
                            <button
                                onClick={() => handleDisconnect("calendar")}
                                className="px-3 py-1 text-xs bg-red-900/50 text-red-200 rounded hover:bg-red-900 transition-colors"
                            >
                                Disconnect
                            </button>
                        ) : (
                            <button
                                onClick={() => handleConnect("calendar")}
                                className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-500 transition-colors"
                            >
                                Connect
                            </button>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};
