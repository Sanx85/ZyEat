// Assets/js/tailwind_config.js

tailwind.config = {
    theme: {
        extend: {
            colors: {
                // Primary App Colors 
                'app-purple': '#4F46E5', // For branding, basic plan, and navigation highlight
                'app-orange': '#F97316', // For premium plan border, call-to-action buttons, and accents
                
                // Utility/Background Colors 
                'primary-dark': '#1F2937', // Dark gray for main headings/text
                'soft-gray': '#F3F4F6',    // Light background for inputs
                
                // Gradient Colors (used in index.html and subscription.html)
                'gradient-start': '#F97316', // Orange
                'gradient-end': '#EF4444',   // Red/Pink
            },
        },
    },
}