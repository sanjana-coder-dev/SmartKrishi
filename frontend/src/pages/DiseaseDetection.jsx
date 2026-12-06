
import React, { useState, useRef } from "react";
import {
  Camera,
  Upload,
  Leaf,
  Search,
  RotateCcw,
  LoaderCircle,
  AlertCircle,
  CheckCircle,
  Image as ImageIcon
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import API from "../api/axios";

const translations = {
  en: {
    title: "Plant Disease Detection",
    subtitle: "Upload a crop leaf photo to check for possible diseases.",
    banner: "Protect your crops with SmartKrishi",
    bannerText: "Take a clear photo of the affected leaf or select one from your gallery.",
    selectCrop: "Select your crop",
    choose: "Choose crop",
    tomato: "Tomato",
    potato: "Potato",
    pepper: "Bell Pepper",
    ragi: "Ragi",
    maize: "Maize",
    paddy: "Paddy",
    cotton: "Cotton",
    groundnut: "Groundnut",
    imageTitle: "Upload Leaf Image",
    camera: "Take Photo",
    gallery: "Choose from Gallery",
    remove: "Remove Image",
    detect: "Detect Disease",
    detecting: "Analyzing image...",
    result: "Detection Result",
    disease: "Possible Disease",
    confidence: "Model Confidence",
    guidance: "Farmer Guidance",
    success: "Image analysis completed.",
    noImage: "Please select or capture a leaf image.",
    noCrop: "Please select a crop.",
    imageError: "Please upload a valid image.",
    sizeError: "Image must be smaller than 5 MB.",
    apiError: "Unable to analyze the image. Check that the backend is running and the model is connected.",
    reset: "Start Again",
    note: "Use a clear photo of one affected leaf in good lighting. AI predictions are not a confirmed diagnosis. Consult an agricultural expert before applying treatment.",
    unsupported: "The model could not confidently identify this image. Please take another clear photo or consult an agricultural expert.",
    preview: "Image Preview"
  },
  kn: {
    title: "ಬೆಳೆ ರೋಗ ಪತ್ತೆ",
    subtitle: "ಬೆಳೆಯ ಎಲೆಯ ಫೋಟೋ ಹಾಕಿ ಸಂಭವನೀಯ ರೋಗವನ್ನು ತಿಳಿಯಿರಿ.",
    banner: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿಯೊಂದಿಗೆ ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ರಕ್ಷಿಸಿ",
    bannerText: "ರೋಗ ಇರುವ ಎಲೆಯ ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆದು ಅಥವಾ ಗ್ಯಾಲರಿಯಿಂದ ಆಯ್ಕೆಮಾಡಿ.",
    selectCrop: "ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    choose: "ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ",
    tomato: "ಟೊಮೇಟೊ",
    potato: "ಆಲೂಗಡ್ಡೆ",
    pepper: "ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿ",
    ragi: "ರಾಗಿ",
    maize: "ಮೆಕ್ಕೆಜೋಳ",
    paddy: "ಭತ್ತ",
    cotton: "ಹತ್ತಿ",
    groundnut: "ಕಡಲೆಕಾಯಿ",
    imageTitle: "ಎಲೆಯ ಫೋಟೋ ಹಾಕಿ",
    camera: "ಫೋಟೋ ತೆಗೆಯಿರಿ",
    gallery: "ಗ್ಯಾಲರಿಯಿಂದ ಆಯ್ಕೆಮಾಡಿ",
    remove: "ಫೋಟೋ ತೆಗೆದುಹಾಕಿ",
    detect: "ರೋಗ ಪತ್ತೆಮಾಡಿ",
    detecting: "ಫೋಟೋ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
    result: "ರೋಗ ಪತ್ತೆ ಫಲಿತಾಂಶ",
    disease: "ಸಂಭವನೀಯ ರೋಗ",
    confidence: "ಮಾದರಿಯ ವಿಶ್ವಾಸದ ಪ್ರಮಾಣ",
    guidance: "ರೈತರಿಗೆ ಸಲಹೆ",
    success: "ಫೋಟೋ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ.",
    noImage: "ದಯವಿಟ್ಟು ಎಲೆಯ ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ.",
    noCrop: "ದಯವಿಟ್ಟು ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    imageError: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    sizeError: "ಚಿತ್ರದ ಗಾತ್ರ 5 MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.",
    apiError: "ಚಿತ್ರವನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬ್ಯಾಕೆಂಡ್ ಮತ್ತು AI ಮಾದರಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    reset: "ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",
    note: "ಒಂದು ಎಲೆಯ ಸ್ಪಷ್ಟ ಫೋಟೋವನ್ನು ಉತ್ತಮ ಬೆಳಕಿನಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳಿ. AI ಫಲಿತಾಂಶವು ಖಚಿತ ರೋಗನಿರ್ಣಯವಲ್ಲ. ಔಷಧಿ ಬಳಸುವ ಮೊದಲು ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ.",
    unsupported: "ಈ ಚಿತ್ರವನ್ನು ಮಾದರಿಯಿಂದ ಸ್ಪಷ್ಟವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೊಂದು ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆದುಕೊಳ್ಳಿ ಅಥವಾ ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    preview: "ಫೋಟೋ ಪೂರ್ವವೀಕ್ಷಣೆ"
  }
};

const cropOptions = [
  { value: "Tomato", key: "tomato" },
  { value: "Potato", key: "potato" },
  { value: "Pepper", key: "pepper" },
  { value: "Ragi", key: "ragi" },
  { value: "Maize", key: "maize" },
  { value: "Paddy", key: "paddy" },
  { value: "Cotton", key: "cotton" },
  { value: "Groundnut", key: "groundnut" }
];

function DiseaseDetection() {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;

  const [crop, setCrop] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cameraRef = useRef(null);
  const galleryRef = useRef(null);

  const handleImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setResult(null);

    if (!file.type.startsWith("image/")) {
      setError(t.imageError);
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError(t.sizeError);
      event.target.value = "";
      return;
    }

    setImage(file);

    const imageUrl = URL.createObjectURL(file);
    setPreview((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return imageUrl;
    });
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);

    setImage(null);
    setPreview("");
    setResult(null);
    setError("");

    if (cameraRef.current) cameraRef.current.value = "";
    if (galleryRef.current) galleryRef.current.value = "";
  };

  const detectDisease = async () => {
    if (!crop) {
      setError(t.noCrop);
      return;
    }

    if (!image) {
      setError(t.noImage);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();

      formData.append("file", image);
      formData.append("crop", crop);
      formData.append("language", language);

      const response = await API.post("/disease-detection/predict", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setResult(response.data);

    } catch (err) {
      console.error("Disease detection error:", err);

      setError(
        err.response?.data?.detail || t.apiError
      );
    } finally {
      setLoading(false);
    }
  };

  const resetPage = () => {
    removeImage();
    setCrop("");
    setError("");
  };

  const isHealthy = (name = "") =>
    name.toLowerCase().includes("healthy") ||
    name.toLowerCase().includes("ಆರೋಗ್ಯಕರ");

  const confidence = Number(
    result?.confidence ?? result?.confidence_score
  );

  const hasConfidence = Number.isFinite(confidence);

  return (
    <div className="disease-page">

      <div className="page-heading">
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="disease-banner">
        <Leaf size={35} />
        <div>
          <h3>{t.banner}</h3>
          <p>{t.bannerText}</p>
        </div>
      </div>

      <div className="disease-card">

        <div className="disease-crop-select">
          <label>{t.selectCrop}</label>

          <select
            value={crop}
            onChange={(event) => {
              setCrop(event.target.value);
              setResult(null);
              setError("");
            }}
          >
            <option value="">{t.choose}</option>

            {cropOptions.map((item) => (
              <option key={item.value} value={item.value}>
                {t[item.key]}
              </option>
            ))}
          </select>
        </div>

        <h2>{t.imageTitle}</h2>

        <div className="disease-upload-area">

          {!preview ? (
            <div className="disease-empty-upload">
              <ImageIcon size={55} />
              <p>{t.bannerText}</p>
            </div>
          ) : (
            <div className="disease-preview">
              <p>{t.preview}</p>
              <img src={preview} alt="Selected crop leaf" />
            </div>
          )}

          <input
            ref={cameraRef}
            type="file"
            accept="image/*"
            capture="environment"
            hidden
            onChange={handleImage}
          />

          <input
            ref={galleryRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImage}
          />

          <div className="disease-upload-buttons">

            <button
              type="button"
              onClick={() => cameraRef.current?.click()}
              className="disease-camera-button"
            >
              <Camera size={19} />
              {t.camera}
            </button>

            <button
              type="button"
              onClick={() => galleryRef.current?.click()}
              className="disease-gallery-button"
            >
              <Upload size={19} />
              {t.gallery}
            </button>

          </div>

          {preview && (
            <button
              type="button"
              className="disease-remove-button"
              onClick={removeImage}
            >
              {t.remove}
            </button>
          )}

        </div>

        <div className="disease-actions">

          <button
            type="button"
            className="disease-detect-button"
            onClick={detectDisease}
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle size={20} />
                {t.detecting}
              </>
            ) : (
              <>
                <Search size={20} />
                {t.detect}
              </>
            )}
          </button>

          <button
            type="button"
            className="disease-reset-button"
            onClick={resetPage}
          >
            <RotateCcw size={18} />
            {t.reset}
          </button>

        </div>

        {error && (
          <div className="disease-error">
            <AlertCircle size={19} />
            {error}
          </div>
        )}

      </div>

      {result && (
        <section className="disease-result-card">

          <h2>{t.result}</h2>

          <div className="disease-result-heading">
            {isHealthy(result.prediction) ? (
              <CheckCircle size={28} />
            ) : (
              <AlertCircle size={28} />
            )}

            <div>
              <h3>{result.prediction || result.disease || "Unknown"}</h3>
              <p>{t.disease}</p>
            </div>
          </div>

          {hasConfidence && (
            <div className="disease-confidence">
              <div>
                <strong>{t.confidence}</strong>
                <strong>{confidence.toFixed(2)}%</strong>
              </div>

              <div className="disease-confidence-track">
                <div
                  className="disease-confidence-fill"
                  style={{
                    width: `${Math.min(100, Math.max(0, confidence))}%`
                  }}
                />
              </div>
            </div>
          )}

          <div className="disease-guidance">
            <h3>{t.guidance}</h3>
            <p>
              {result.guidance ||
                result.treatment ||
                t.unsupported}
            </p>
          </div>

          <p className="disease-success">{t.success}</p>

        </section>
      )}

      <div className="disease-note">
        <AlertCircle size={20} />
        <p>{t.note}</p>
      </div>

    </div>
  );
}

export default DiseaseDetection;
