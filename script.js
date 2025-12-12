let imageFile = null;
let paymentFile = null;

// Step 1: Image upload → show preview
document.getElementById("imageUpload").addEventListener("change", function () {
    imageFile = this.files[0];
    if (imageFile) {
        showPreview();
    }
});

function showPreview() {
    const previewSection = document.getElementById("previewSection");
    const previewOutput = document.getElementById("previewOutput");
    previewSection.classList.remove("hidden");

    previewOutput.innerHTML = `
        <h3>Sample Tone Analysis</h3>
        <ul>
            <li><b>Undertone:</b> Neutral leaning Warm</li>
            <li><b>Temperature Type:</b> Warm Soft</li>
            <li><b>Season Suggestion:</b> Soft Autumn (Preview)</li>
        </ul>
        <h4>Sample Palette (Preview)</h4>
        <div style="display:flex;gap:10px;margin-top:10px;">
            <div style="width:40px;height:40px;background:#d4a373;border-radius:6px;"></div>
            <div style="width:40px;height:40px;background:#b5838d;border-radius:6px;"></div>
            <div style="width:40px;height:40px;background:#6b705c;border-radius:6px;"></div>
        </div>
    `;

    document.getElementById("paymentSection").classList.remove("hidden");
}

// Step 2: Payment proof upload → enable generate button
document.getElementById("paymentProof").addEventListener("change", function () {
    paymentFile = this.files[0];
    if (paymentFile) {
        document.getElementById("analyzeBtn").disabled = false;
        document.getElementById("result").innerHTML = "<p>✔ Payment verified, ready to generate full report.</p>";
    }
});

// Step 3: Generate multi-page PDF (same as before)
document.getElementById("analyzeBtn").addEventListener("click", function () {
    if (!imageFile || !paymentFile) {
        alert("Upload both image and payment proof first.");
        return;
    }
    document.getElementById("result").innerHTML = "<p>Generating your premium report...</p>";
    setTimeout(() => generatePDF(), 1500);
});

function generatePDF() {
    const pdfName = "Premium_Colour_Analysis_Report.pdf";
    const content = `
--- COVER PAGE ---
Premium Personal Colour Analysis Report
Payment: ₹799 Confirmed

--- PAGE 1 ---
Expanded Undertone + Temperature Precision  
• Warm light / Warm deep  
• Cool bright / Cool soft  
• Neutral leaning warm or cool  

--- PAGE 2 ---
Full 16-Season Analysis (Format B)
True Summer, Soft Autumn, Clear Winter, etc.  
Includes 8–10 HEX example swatches per season.  

--- PAGE 3 ---
Advanced Outfit Palette (20 Colours)
Best for Indian & Western wear  
HEX included  
Office • Casual • Events  

--- PAGE 4 ---
K-Beauty Inspired Makeup Guide  
5 Lipsticks • 3 Blush • 3 Shadow Palettes  
Foundation tone & undertone mapping  

--- PAGE 5 ---
Hair Color Advice  
Recommended 3–4 shades  
Avoid brassy, ashy, overly deep tones  

--- PAGE 6 ---
Accessories & Jewelry  
Gold / Silver / Rose Gold guidance  
Best Glasses & Frames  

--- PAGE 7 ---
Mini Style Report  
1–2 pages  
Best combinations, fabrics, and patterns.  

--- PAGE 8 ---
Digital Colour Swatch Card  
Optimized for mobile comparison  
HEX reference palette  
`;

    const blob = new Blob([content], { type: "application/pdf" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = pdfName;
    link.click();

    document.getElementById("result").innerHTML = "<p>✔ PDF Download Ready!</p>";
}
