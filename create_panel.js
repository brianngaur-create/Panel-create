export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ status: 'error', message: 'Hanya metode POST yang diizinkan' });
    }
    
    const { username, password, jenisPanel, ram } = req.body;
    
    // Konfigurasi Pterodactyl
    const domain = "https://sanzy.webserverku.biz.id";
    const plta = "ptla_wSJufvKqSepXSGQzXrgsf2NWWmuDeBjNy7DdcDYaQDm";
    
    // Format Data User
    const userData = {
        email: `${username.toLowerCase()}@yann.com`,
        username: username.toLowerCase(),
        first_name: username,
        last_name: "Yann",
        password: password,
        root_admin: jenisPanel === 'admin'
    };
    
    try {
        const response = await fetch(`${domain}/api/application/users`, {
            method: 'POST',
            headers: {
                "Accept": "application/vnd.pterodactyl.v1+json",
                "Content-Type": "application/json",
                "Authorization": `Bearer ${plta}`
            },
            body: JSON.stringify(userData)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            return res.status(200).json({ status: 'success', data: result.attributes });
        } else {
            const errorMsg = result.errors?.[0]?.detail || "Gagal membuat akun.";
            return res.status(400).json({ status: 'error', message: errorMsg });
        }
    } catch (error) {
        return res.status(500).json({ status: 'error', message: "Koneksi ke Pterodactyl bermasalah." });
    }
}