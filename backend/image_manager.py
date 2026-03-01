"""
Image Manager - Télécharge et gère les images externes
Ce script télécharge toutes les images externes au premier lancement
et les stocke localement dans le dossier /uploads/
"""

import os
import hashlib
import asyncio
import aiohttp
import logging
from pathlib import Path
from urllib.parse import urlparse, unquote
from typing import Dict, List, Optional
import json

# Configuration
UPLOADS_DIR = Path(__file__).parent / "uploads"
IMAGES_MANIFEST = Path(__file__).parent / "images_manifest.json"

# Logger
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Liste de toutes les images externes utilisées dans le site
EXTERNAL_IMAGES = [
    # Logo
    {
        "url": "https://customer-assets.emergentagent.com/job_85ef88a4-f3ec-4a1a-955a-38af7168e13f/artifacts/ebnrohxx_%20logo%20TGL%20blanc%20-2.png",
        "local_name": "logo-tgl-blanc.png",
        "category": "branding"
    },
    # Portfolio Screenshots
    {
        "url": "https://customer-assets.emergentagent.com/job_premium-site-revamp/artifacts/gs9huqm3_Screenshot%202025-12-24%20at%2004.44.16.png",
        "local_name": "portfolio-proseptic.png",
        "category": "portfolio"
    },
    {
        "url": "https://customer-assets.emergentagent.com/job_premium-site-revamp/artifacts/1xs8q8qj_Screenshot%202025-12-24%20at%2004.44.39.png",
        "local_name": "portfolio-corner-cottage.png",
        "category": "portfolio"
    },
    # Portfolio from thegoodlead.us
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2023/12/punta-cana-portfolio.jpg.webp",
        "local_name": "portfolio-punta-cana.webp",
        "category": "portfolio"
    },
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2023/12/ggre-portfolio.jpg.webp",
        "local_name": "portfolio-ggre.webp",
        "category": "portfolio"
    },
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2023/12/casa-de-marce-lportfolio.jpg.webp",
        "local_name": "portfolio-casa-marcel.webp",
        "category": "portfolio"
    },
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2023/12/car-wash-portfolio.jpg.webp",
        "local_name": "portfolio-car-wash.webp",
        "category": "portfolio"
    },
    # Tech Partners Logos
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2023/12/google-parner-logo.png.webp",
        "local_name": "logo-google-partner.webp",
        "category": "partners"
    },
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2023/12/meta-2.png.webp",
        "local_name": "logo-meta.webp",
        "category": "partners"
    },
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2023/12/openailogo.png.webp",
        "local_name": "logo-openai.webp",
        "category": "partners"
    },
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2023/12/applelogo.png.webp",
        "local_name": "logo-apple.webp",
        "category": "partners"
    },
    # Content Images
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2023/12/icon020-copy-1024x805.png.webp",
        "local_name": "icon-tgl.webp",
        "category": "content"
    },
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2024/02/happy-caucasian-woman-using-technology-at-home-lifestyle-blogger-communicating-with-followers.jpg.webp",
        "local_name": "content-social-media.webp",
        "category": "content"
    },
    {
        "url": "https://thegoodlead.us/wp-content/uploads/2024/03/AdobeStock_175636988-scaled.jpeg.webp",
        "local_name": "content-team.webp",
        "category": "content"
    },
    # Unsplash images (services pages)
    {
        "url": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
        "local_name": "service-web-design.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1600&q=80",
        "local_name": "service-showcase.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
        "local_name": "service-ecommerce.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&q=80",
        "local_name": "service-booking.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&q=80",
        "local_name": "service-seo.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?w=1600&q=80",
        "local_name": "service-seo-traditional.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1600&q=80",
        "local_name": "service-geo-ai.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&q=80",
        "local_name": "service-multilingual.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80",
        "local_name": "service-social-media.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1600&q=80",
        "local_name": "service-content-creation.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80",
        "local_name": "service-branding.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1626785774625-0b1c2c4eab67?w=1600&q=80",
        "local_name": "service-logo-design.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=1200&q=80",
        "local_name": "service-email-marketing.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1600&q=80",
        "local_name": "service-email-list.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&q=80",
        "local_name": "service-software.jpg",
        "category": "services"
    },
    {
        "url": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
        "local_name": "service-mobile-app.jpg",
        "category": "services"
    },
    # Homepage sections
    {
        "url": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80",
        "local_name": "home-team.jpg",
        "category": "homepage"
    },
    {
        "url": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1600&q=80",
        "local_name": "home-office.jpg",
        "category": "homepage"
    },
    # Contact page
    {
        "url": "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&q=80",
        "local_name": "contact-map.jpg",
        "category": "contact"
    },
]


class ImageManager:
    def __init__(self):
        self.uploads_dir = UPLOADS_DIR
        self.manifest_path = IMAGES_MANIFEST
        self.manifest: Dict[str, str] = {}
        self._ensure_directories()
        self._load_manifest()
    
    def _ensure_directories(self):
        """Crée les dossiers nécessaires"""
        categories = ["branding", "portfolio", "partners", "content", "services", "homepage", "contact"]
        for category in categories:
            (self.uploads_dir / category).mkdir(parents=True, exist_ok=True)
    
    def _load_manifest(self):
        """Charge le manifest des images déjà téléchargées"""
        if self.manifest_path.exists():
            with open(self.manifest_path, 'r') as f:
                self.manifest = json.load(f)
    
    def _save_manifest(self):
        """Sauvegarde le manifest"""
        with open(self.manifest_path, 'w') as f:
            json.dump(self.manifest, f, indent=2)
    
    def get_local_path(self, image_info: dict) -> Path:
        """Retourne le chemin local pour une image"""
        return self.uploads_dir / image_info["category"] / image_info["local_name"]
    
    def get_local_url(self, image_info: dict) -> str:
        """Retourne l'URL locale pour une image"""
        return f"/uploads/{image_info['category']}/{image_info['local_name']}"
    
    async def download_image(self, session: aiohttp.ClientSession, image_info: dict) -> bool:
        """Télécharge une image"""
        url = image_info["url"]
        local_path = self.get_local_path(image_info)
        
        # Skip si déjà téléchargé
        if url in self.manifest and local_path.exists():
            logger.info(f"✓ Already exists: {image_info['local_name']}")
            return True
        
        try:
            async with session.get(url, timeout=aiohttp.ClientTimeout(total=30)) as response:
                if response.status == 200:
                    content = await response.read()
                    local_path.write_bytes(content)
                    self.manifest[url] = str(local_path)
                    logger.info(f"✓ Downloaded: {image_info['local_name']}")
                    return True
                else:
                    logger.error(f"✗ Failed ({response.status}): {url}")
                    return False
        except Exception as e:
            logger.error(f"✗ Error downloading {url}: {e}")
            return False
    
    async def download_all_images(self) -> Dict[str, any]:
        """Télécharge toutes les images externes"""
        results = {"success": 0, "failed": 0, "skipped": 0, "errors": []}
        
        async with aiohttp.ClientSession() as session:
            for image_info in EXTERNAL_IMAGES:
                local_path = self.get_local_path(image_info)
                
                if local_path.exists():
                    results["skipped"] += 1
                    continue
                
                success = await self.download_image(session, image_info)
                if success:
                    results["success"] += 1
                else:
                    results["failed"] += 1
                    results["errors"].append(image_info["url"])
        
        self._save_manifest()
        return results
    
    def get_url_mapping(self) -> Dict[str, str]:
        """Retourne le mapping URL externe -> URL locale"""
        mapping = {}
        for image_info in EXTERNAL_IMAGES:
            local_path = self.get_local_path(image_info)
            if local_path.exists():
                mapping[image_info["url"]] = self.get_local_url(image_info)
        return mapping
    
    def get_status(self) -> Dict[str, any]:
        """Retourne le statut des images"""
        total = len(EXTERNAL_IMAGES)
        downloaded = sum(1 for img in EXTERNAL_IMAGES if self.get_local_path(img).exists())
        return {
            "total": total,
            "downloaded": downloaded,
            "pending": total - downloaded,
            "ready": downloaded == total
        }


# Instance globale
image_manager = ImageManager()


async def init_images():
    """Initialise les images au démarrage"""
    logger.info("🖼️ Checking images...")
    status = image_manager.get_status()
    
    if not status["ready"]:
        logger.info(f"📥 Downloading {status['pending']} images...")
        results = await image_manager.download_all_images()
        logger.info(f"✅ Download complete: {results['success']} success, {results['failed']} failed, {results['skipped']} skipped")
    else:
        logger.info("✅ All images already downloaded")
    
    return image_manager.get_status()


# Pour les tests
if __name__ == "__main__":
    asyncio.run(init_images())
