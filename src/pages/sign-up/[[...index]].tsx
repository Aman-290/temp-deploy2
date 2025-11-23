import { SignUp } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

export default function Page() {
    return (
        <div className="flex justify-center items-center min-h-screen bg-[#111] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-[#111] to-[#111]">
            <SignUp
                appearance={{
                    baseTheme: dark,
                    variables: {
                        colorPrimary: "#7c3aed", // Violet 600
                        colorBackground: "#1a1a1a",
                        colorInputBackground: "#262626",
                        colorInputText: "white",
                        colorText: "white",
                        colorTextSecondary: "#a1a1aa",
                    },
                    elements: {
                        card: "border border-white/10 shadow-2xl shadow-purple-500/10",
                        formButtonPrimary: "bg-purple-600 hover:bg-purple-700 transition-colors",
                        footerActionLink: "text-purple-400 hover:text-purple-300",
                    }
                }}
            />
        </div>
    );
}
