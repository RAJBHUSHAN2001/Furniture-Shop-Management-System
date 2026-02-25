const fs = require('fs');
const https = require('https');

const images = [
    { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800', path: 'uploads/sofa1.jpg' },
    { url: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800', path: 'uploads/recliner1.jpg' },
    { url: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=800', path: 'uploads/dining-table1.jpg' },
    { url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800', path: 'uploads/accent-chair1.jpg' },
    { url: 'https://images.unsplash.com/photo-1532372576444-ea2f7a94f6c4?auto=format&fit=crop&q=80&w=800', path: 'uploads/coffee-table1.jpg' },
    { url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800', path: 'uploads/sectional1.jpg' },
    { url: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800', path: 'uploads/office-chair1.jpg' },
    { url: 'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=800', path: 'uploads/console1.jpg' },
    { url: 'https://images.unsplash.com/photo-1505693314120-0d443867aa91?auto=format&fit=crop&q=80&w=800', path: 'uploads/bed1.jpg' },
    { url: 'https://images.unsplash.com/photo-1595526114101-11b0e029c8fe?auto=format&fit=crop&q=80&w=800', path: 'uploads/wardrobe1.jpg' },
    { url: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&q=80&w=800', path: 'uploads/chesterfield1.jpg' },
    { url: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=800', path: 'uploads/dining-set1.jpg' },
    { url: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=800', path: 'uploads/lamp1.jpg' },
    { url: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&q=80&w=800', path: 'uploads/dresser1.jpg' },
    { url: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&q=80&w=800', path: 'uploads/bar-stools1.jpg' }
];

const download = (url, path) => {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            if (res.statusCode !== 200) {
                reject(new Error(`Failed to download ${url}: ${res.statusCode}`));
                return;
            }
            const stream = fs.createWriteStream(path);
            res.pipe(stream);
            stream.on('finish', () => {
                stream.close();
                resolve();
            });
        }).on('error', reject);
    });
};

async function downloadAll() {
    if (!fs.existsSync('uploads')) {
        fs.mkdirSync('uploads');
    }
    for (const img of images) {
        try {
            await download(img.url, img.path);
            console.log(`Downloaded ${img.path}`);
        } catch (err) {
            console.error(err);
        }
    }
}

downloadAll();
