export default async function handler(req, res) {

    // Allow POST requests only
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    try {

        // Get Power Automate URL from Vercel
        const flowURL = process.env.POWER_AUTOMATE_URL;

        if (!flowURL) {
            return res.status(500).json({
                success: false,
                message: "Power Automate URL not configured"
            });
        }

        // Trigger Power Automate
        const response = await fetch(flowURL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                action: "startCase",
                source: "eCOB Website"
            })
        });

        if (!response.ok) {
            throw new Error(
                "Power Automate returned " + response.status
            );
        }

        // Return success
        return res.status(200).json({
            success: true,
            message: "Power Automate triggered successfully"
        });

    } catch (error) {

        console.error("Automation Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to trigger Power Automate"
        });

    }
}
