import { MdDarkMode, MdLightMode } from "react-icons/md";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
    const { isDark, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
            title={isDark ? "Mudar para modo claro" : "Mudar para modo escuro"}
        >
            {isDark ? (
                <MdLightMode className="text-yellow-400 text-xl" />
            ) : (
                <MdDarkMode className="text-gray-600 text-xl" />
            )}
        </button>
    );
};

export default ThemeToggle;
