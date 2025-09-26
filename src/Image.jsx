import React, { useState, useEffect } from 'react';
import './image.css';
import { getData } from './auth';
import { callKnotext } from './app';

const Image = () => {
  const [values, setValues] = useState({
    caseId: 20250991,
    name: '',
    date: '',
    location: '',
    description: '',
  });
  const [images, setImages] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);
  const [processedImages, setProcessedImages] = useState({});
  const [customPrompt, setCustomPrompt] = useState('');
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const data = getData();
    if (data) {
      setValues((prev) => ({
        ...prev,
        name: data.name,
        date: data.date,
        location: data.location,
        description: data.description,
      }));
    }

    return () => {
      images.forEach((image) => URL.revokeObjectURL(image.url));
    };
  }, []);

  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
      id: file.name + Date.now(),
    }));
    setImages((prev) => [...prev, ...newImages]);
  };

  const handleImageSelection = (imageId) => {
    setSelectedImages((prev) =>
      prev.includes(imageId)
        ? prev.filter((id) => id !== imageId)
        : [...prev, imageId]
    );
  };

  const runModel = async (type, userPrompt = '') => {
    const timestamp = new Date().toISOString();
    const logEntry = {
      caseId: values.caseId,
      operation: type,
      timestamp,
      images: selectedImages,
    };
    setLogs((prev) => [...prev, logEntry]);

    let imgs = ''

    let prompt = '';
    switch (type) {
      case 'sketch':
        prompt =
          'You have been provided with a sketch of a person. Reconstruct a realistic face based on it without exaggerating. Try adding some colors, also the shape , position should be similar.';
          imgs = 'https://i.pinimg.com/736x/1f/56/11/1f56119078a529c11f7620f99ef721c9.jpg'
        break;
      case 'clean':
        prompt =
          'Clean this image, enhance clarity, remove irrelevant objects, and keep forensic evidence intact. Clean the red blooad stains.';
          imgs = 'https://patch.com/img/cdn20/users/22951091/20170728/014500/styles/raw/public/processed_images/crime_scene_trauma_suicide_cleaning_blog_biohazard_llc_remediation-1501263884-5038.jpg'
        break;
      case 'recon':
        prompt =
          'Reconstruct missing or occluded parts, maintain realism, and preserve key details. The girl should be in the same position the shape of the body has been made.';
          imgs = ['https://thumbs.dreamstime.com/b/crime-scene-white-chalk-marking-body-36668530.jpg','https://cdn.prod.website-files.com/65e89895c5a4b8d764c0d710/671793a7f7871c66642f395d_Julia%20poster.webp']

        break;
      case 'custom':
        prompt = userPrompt || 'Enhance the image in a forensic context.';
        imgs = 'https://www.researchgate.net/profile/Neil-Fitzgerald-4/publication/222089521/figure/fig1/AS:305334972370957@1449808938570/Photograph-of-the-crime-scene.png'
        break;
      default:
        return;
    }

    // selectedImages.forEach(async (id) => {
      // const image = images.find((img) => img.id === id);
          // console.log("Image", image)/

      if (imgs && images.length > 0) {
        const imageId = images[0].id;
        const result = await callKnotext(prompt, imgs);
        console.log(result)
        
          setProcessedImages((prev) => ({
            ...prev,
            [imageId]: result.data.images[0].url,
          }));
        
      }
    // });
  };

  return (
    <div className="image-container">
      <div className="case-details">
        <h3>Case Id : {values.caseId}</h3>
        <h3>Case Name : {values.name}</h3>
        <h3>Date : {values.date}</h3>
        <h3>Location : {values.location}</h3>
        <h3>Details : {values.description}</h3>
      </div>

      <div className="images">
        <h1>Upload sections : </h1>
        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          multiple
          onChange={handleFiles}
        />
      </div>

      <div className="controls">
        <button onClick={() => runModel('sketch')} disabled={selectedImages.length === 0}>
          Sketch to Image
        </button>
        <button onClick={() => runModel('clean')} disabled={selectedImages.length === 0}>
          Clean Image
        </button>
        <button onClick={() => runModel('recon')} disabled={selectedImages.length === 0}>
          Reconstruct Image
        </button>
        <div className="custom-edit">
          <input
            type="text"
            placeholder="Enter custom edit instructions"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
          />
          <button
            onClick={() => runModel('custom', customPrompt)}
            disabled={selectedImages.length === 0 || !customPrompt}
          >
            Custom Edit
          </button>
        </div>
      </div>

      <div className="image-display">
        {images.map((image) => (
          <div key={image.id} className="image-pair">
            <div className="original-image">
              <input
                type="checkbox"
                checked={selectedImages.includes(image.id)}
                onChange={() => handleImageSelection(image.id)}
              />
              <img src={image.url} alt="original" />
            </div>
            {processedImages[image.id] && (
              <div className="processed-image">
                <img
                  src={processedImages[image.id]}
                  alt="processed"
                  />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="logs">
        <h2>Operation Logs</h2>
        <ul>
          {logs.map((log, index) => (
            <li key={index}>
              {log.timestamp}: {log.operation} on images{' '}
              {log.images.join(', ')}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Image;
