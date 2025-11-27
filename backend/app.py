from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import numpy as np
import cv2
import io
import base64
import torch
import torch.nn as nn
from torchvision import models, transforms
from sklearn.cluster import KMeans
import matplotlib.pyplot as plt
from io import BytesIO
import sqlite3
import json
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def init_db():
    conn = sqlite3.connect('detections.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS detections (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT NOT NULL,
            before_filename TEXT NOT NULL,
            after_filename TEXT NOT NULL,
            status TEXT NOT NULL,
            loss_percent REAL NOT NULL,
            severity TEXT NOT NULL,
            vegetation_loss_percent REAL,
            before_water_area REAL,
            after_water_area REAL,
            confidence_score REAL,
            affected_area_hectares REAL,
            analysis_data TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()


init_db()


try:
    model = models.resnet18(weights=None)
    model.fc = nn.Linear(model.fc.in_features, 2)
    model.load_state_dict(torch.load("model.pth", map_location=torch.device('cpu')))
    model.eval()
    MODEL_LOADED = True
except:
    MODEL_LOADED = False

def save_detection_record(detection_data):
    """Save detection record to database"""
    try:
        conn = sqlite3.connect('detections.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO detections (
                timestamp, before_filename, after_filename, status, 
                loss_percent, severity, vegetation_loss_percent,
                before_water_area, after_water_area, confidence_score,
                affected_area_hectares, analysis_data
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            detection_data['timestamp'],
            detection_data['before_filename'],
            detection_data['after_filename'],
            detection_data['status'],
            detection_data['loss_percent'],
            detection_data['severity'],
            detection_data.get('vegetation_loss_percent', 0),
            detection_data.get('before_water_area', 0),
            detection_data.get('after_water_area', 0),
            detection_data.get('confidence_score', 0),
            detection_data.get('affected_area_hectares', 0),
            detection_data['analysis_data']
        ))
        
        record_id = cursor.lastrowid
        conn.commit()
        conn.close()
        return record_id
    except Exception as e:
        print(f"Error saving detection record: {e}")
        return None

def get_detection_history(limit=50):
    """Get detection history from database"""
    try:
        conn = sqlite3.connect('detections.db')
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT id, timestamp, before_filename, after_filename, 
                   status, loss_percent, severity, confidence_score,
                   created_at 
            FROM detections 
            ORDER BY created_at DESC 
            LIMIT ?
        ''', (limit,))
        
        records = cursor.fetchall()
        conn.close()
        
        return [{
            'id': record[0],
            'timestamp': record[1],
            'before_filename': record[2],
            'after_filename': record[3],
            'status': record[4],
            'loss_percent': record[5],
            'severity': record[6],
            'confidence_score': record[7],
            'created_at': record[8]
        } for record in records]
    except Exception as e:
        print(f"Error fetching detection history: {e}")
        return []

def load_and_resize(image_file, size=(256, 256)):
    try:
        img = Image.open(io.BytesIO(image_file)).convert("RGB")
        img = np.array(img)
        img = cv2.resize(img, size)
        return img
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error loading image: {str(e)}")

def image_to_base64(image_array):
    """Convert numpy array to base64"""
    try:
        img_pil = Image.fromarray(image_array)
        buffer = io.BytesIO()
        img_pil.save(buffer, format="JPEG")
        return base64.b64encode(buffer.getvalue()).decode("utf-8")
    except Exception as e:
        return ""

def calculate_vegetation_index(img_rgb):
    """Calculate simple vegetation index using RGB"""
    try:
        r, g, b = img_rgb[:,:,0], img_rgb[:,:,1], img_rgb[:,:,2]
      
        denominator = g + r
        denominator = np.where(denominator == 0, 1, denominator) 
        grvi = (g - r) / denominator
        grvi = np.nan_to_num(grvi, nan=0.0, posinf=0.0, neginf=0.0) 
        return np.clip(grvi * 255, 0, 255).astype("uint8")
    except Exception as e:
      
        return np.zeros((img_rgb.shape[0], img_rgb.shape[1]), dtype="uint8")

def detect_water_bodies(img_rgb):
    """Detect water bodies using HSV color space"""
    try:
        hsv = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2HSV)
      
        lower_blue = np.array([100, 50, 50])
        upper_blue = np.array([130, 255, 255])
        mask = cv2.inRange(hsv, lower_blue, upper_blue)
        return mask
    except Exception as e:
        return np.zeros((img_rgb.shape[0], img_rgb.shape[1]), dtype="uint8")

def analyze_image_quality(img_array):
    """Analyze image quality metrics"""
    try:

        gray = cv2.cvtColor(img_array, cv2.COLOR_RGB2GRAY)
        contrast = np.std(gray)
        
       
        brightness = np.mean(gray)
        
      
        blur = cv2.Laplacian(gray, cv2.CV_64F).var()
        
        return {
            "contrast": round(float(contrast), 2),
            "brightness": round(float(brightness), 2),
            "sharpness": round(float(blur), 2)
        }
    except Exception as e:
        return {
            "contrast": 0.0,
            "brightness": 0.0,
            "sharpness": 0.0
        }

def generate_change_statistics(before_img, after_img):
    """Generate detailed change statistics"""
    try:
        before_gray = cv2.cvtColor(before_img, cv2.COLOR_RGB2GRAY)
        after_gray = cv2.cvtColor(after_img, cv2.COLOR_RGB2GRAY)
        
      
        mad = np.mean(np.abs(before_gray.astype("float") - after_gray.astype("float")))
        
     
        similarity = 1 - (mad / 255.0)  
        
        return {
            "structural_similarity": round(similarity, 3),
            "mean_absolute_difference": round(mad, 2),
            "change_intensity": "High" if mad > 50 else "Medium" if mad > 20 else "Low"
        }
    except Exception as e:
        return {
            "structural_similarity": 0.0,
            "mean_absolute_difference": 0.0,
            "change_intensity": "Unknown"
        }

@app.post("/compare")
async def compare_images(before: UploadFile = File(...), after: UploadFile = File(...)):
    try:
        before_img = load_and_resize(await before.read())
        after_img = load_and_resize(await after.read())

      
        before_hsv = cv2.cvtColor(before_img, cv2.COLOR_RGB2HSV)
        after_hsv = cv2.cvtColor(after_img, cv2.COLOR_RGB2HSV)

        before_green = before_hsv[:, :, 1]
        after_green = after_hsv[:, :, 1]

       
        diff = before_green.astype("float") - after_green.astype("float")
        diff = np.clip(diff, 0, 255).astype("uint8")

       
        _, thresh = cv2.threshold(diff, 30, 255, cv2.THRESH_BINARY)

      
        loss_percent = (np.sum(thresh > 0) / (256 * 256)) * 100

    
        heatmap = cv2.applyColorMap(diff, cv2.COLORMAP_JET)
        heatmap = cv2.cvtColor(heatmap, cv2.COLOR_BGR2RGB)

   
        before_veg = calculate_vegetation_index(before_img)
        after_veg = calculate_vegetation_index(after_img)
        veg_change = after_veg.astype("float") - before_veg.astype("float")

      
        before_water = detect_water_bodies(before_img)
        after_water = detect_water_bodies(after_img)

       
        before_quality = analyze_image_quality(before_img)
        after_quality = analyze_image_quality(after_img)

    
        change_stats = generate_change_statistics(before_img, after_img)

       
        heatmap_base64 = image_to_base64(heatmap)
        before_veg_base64 = image_to_base64(cv2.applyColorMap(before_veg, cv2.COLORMAP_VIRIDIS))
        after_veg_base64 = image_to_base64(cv2.applyColorMap(after_veg, cv2.COLORMAP_VIRIDIS))
        
       
        veg_change_vis = cv2.applyColorMap(np.clip(veg_change, 0, 255).astype("uint8"), cv2.COLORMAP_JET)
        veg_change_base64 = image_to_base64(veg_change_vis)

        if loss_percent > 5:
            status = "High Deforestation Risk"
            severity = "high"
        elif loss_percent > 2:
            status = "Moderate Deforestation Risk"
            severity = "medium"
        else:
            status = "No Significant Change"
            severity = "low"

     
        try:
            veg_loss_percent = round(np.mean(veg_change < -10) * 100, 2)
        except:
            veg_loss_percent = 0.0

        
        response_data = {
            "status": status,
            "severity": severity,
            "loss_percent": round(loss_percent, 2),
            "heatmap": heatmap_base64,
            "vegetation_analysis": {
                "before_vegetation": before_veg_base64,
                "after_vegetation": after_veg_base64,
                "vegetation_change": veg_change_base64,
                "vegetation_loss_percent": veg_loss_percent
            },
            "water_bodies": {
                "before_water_area": round(np.sum(before_water > 0) / (256 * 256) * 100, 2),
                "after_water_area": round(np.sum(after_water > 0) / (256 * 256) * 100, 2)
            },
            "image_quality": {
                "before": before_quality,
                "after": after_quality
            },
            "change_statistics": change_stats,
            "detailed_metrics": {
                "affected_area_hectares": round(loss_percent * 100, 2),
                "confidence_score": round(100 - min(loss_percent * 2, 100), 2),
                "risk_level": severity
            }
        }

       
        detection_record = {
            'timestamp': datetime.now().isoformat(),
            'before_filename': before.filename,
            'after_filename': after.filename,
            'status': status,
            'loss_percent': round(loss_percent, 2),
            'severity': severity,
            'vegetation_loss_percent': veg_loss_percent,
            'before_water_area': round(np.sum(before_water > 0) / (256 * 256) * 100, 2),
            'after_water_area': round(np.sum(after_water > 0) / (256 * 256) * 100, 2),
            'confidence_score': round(100 - min(loss_percent * 2, 100), 2),
            'affected_area_hectares': round(loss_percent * 100, 2),
            'analysis_data': json.dumps(response_data)  # Store full analysis data
        }
        
        record_id = save_detection_record(detection_record)
        response_data['record_id'] = record_id

        return response_data

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing images: {str(e)}")

@app.get("/detection-history")
async def get_detection_history_endpoint(limit: int = 20):
    """Get detection history"""
    try:
        history = get_detection_history(limit)
        return {"history": history}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching history: {str(e)}")

@app.get("/detection/{detection_id}")
async def get_detection_details(detection_id: int):
    """Get detailed detection record"""
    try:
        conn = sqlite3.connect('detections.db')
        cursor = conn.cursor()
        
        cursor.execute('SELECT * FROM detections WHERE id = ?', (detection_id,))
        record = cursor.fetchone()
        conn.close()
        
        if record:
            return {
                'id': record[0],
                'timestamp': record[1],
                'before_filename': record[2],
                'after_filename': record[3],
                'status': record[4],
                'loss_percent': record[5],
                'severity': record[6],
                'vegetation_loss_percent': record[7],
                'before_water_area': record[8],
                'after_water_area': record[9],
                'confidence_score': record[10],
                'affected_area_hectares': record[11],
                'analysis_data': json.loads(record[12]),
                'created_at': record[13]
            }
        else:
            raise HTTPException(status_code=404, detail="Detection record not found")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching detection details: {str(e)}")

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "model_loaded": MODEL_LOADED,
        "features": [
            "deforestation_detection",
            "vegetation_analysis", 
            "water_body_detection",
            "image_quality_assessment",
            "detection_history"
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)