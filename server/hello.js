export default function handler(req,res){
    try {
        const data= {message: "Hello from Vercel API !"};
        res.status(200).json(data);
    } catch (error) {
        console.error("Vercel function error:",error);
        res.status(500).json({
            error: "Internal server error",
            details:error.message,
        });
    }
}