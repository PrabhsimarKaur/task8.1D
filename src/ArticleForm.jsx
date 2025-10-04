// // import React from "react";

// // function ArticleForm() {
// //   return (
// //     <div className="form-section">
// //       <label>Title</label>
// //       <input type="text" placeholder="Enter a descriptive title" />

// //       {postType === "Article" && (
// //         <input type="file" onChange={handleImageUpload} />
// //       )}

// //       <label>Abstract</label>
// //       <textarea placeholder="Enter a 1-paragraph abstract" />

// //       <label>Article Text</label>
// //       <textarea className="large" placeholder="Enter the main content of your article" />

// //       <label>Tags</label>
// //       <input
// //         type="text"
// //         placeholder="Please add up to 3 tags to describe what your article is about e.g., Java"
// //       />
// //     </div>
// //   );
// // }

// // export default ArticleForm;

// import React, { useState } from "react";
// import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
// import { getFirestore, collection, addDoc } from "firebase/firestore";
// import { app } from "./firebase"; // adjust the import to your config file

// const storage = getStorage(app);
// const db = getFirestore(app);

// function ArticleForm() {
//   const [title, setTitle] = useState("");
//   const [abstract, setAbstract] = useState("");
//   const [content, setContent] = useState("");
//   const [tags, setTags] = useState("");
//   const [imageFile, setImageFile] = useState(null);
//   const [imageUrl, setImageUrl] = useState("");
//   const [loading, setLoading] = useState(false);

//   // Handle image selection
//   const handleImageUpload = async (e) => {
//     const file = e.target.files[0];
//     setImageFile(file);
//     if (file) {
//       setLoading(true);
//       const storageRef = ref(storage, `articles/${file.name}`);
//       await uploadBytes(storageRef, file);
//       const url = await getDownloadURL(storageRef);
//       setImageUrl(url);
//       setLoading(false);
//     }
//   };

//   // Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     await addDoc(collection(db, "articles"), {
//       title,
//       abstract,
//       content,
//       tags,
//       imageUrl,
//       createdAt: new Date(),
//     });
//     setLoading(false);
//     // Clear form (optional)
//     setTitle("");
//     setAbstract("");
//     setContent("");
//     setTags("");
//     setImageFile(null);
//     setImageUrl("");
//     alert("Article posted!");
//   };

//   return (
//     <form className="form-section" onSubmit={handleSubmit}>
//       <label>Title</label>
//       <input
//         type="text"
//         value={title}
//         placeholder="Enter a descriptive title"
//         onChange={e => setTitle(e.target.value)}
//         required
//       />
//       <label>Add an image:</label>
//       <input type="file" accept="image/*" onChange={handleImageUpload} />
//       {loading && <p>Uploading...</p>}
//       {imageUrl && <p>Image uploaded: <a href={imageUrl}>View</a></p>}
//       <label>Abstract</label>
//       <textarea
//         value={abstract}
//         placeholder="Enter a 1-paragraph abstract"
//         onChange={e => setAbstract(e.target.value)}
//         required
//       />
//       <label>Article Text</label>
//       <textarea
//         className="large"
//         value={content}
//         placeholder="Enter the main content of your article"
//         onChange={e => setContent(e.target.value)}
//         required
//       />
//       <label>Tags</label>
//       <input
//         type="text"
//         value={tags}
//         placeholder="Add up to 3 tags"
//         onChange={e => setTags(e.target.value)}
//       />
//       <button type="submit" disabled={loading} className="post-btn">Post</button>
//     </form>
//   );
// }

// export default ArticleForm;


import React, { useState } from "react";
import { db, storage } from "./firebase"; // Adjust path if necessary
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

function ArticleForm() {
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);


  const handleBrowse = (e) => {
    setImageFile(e.target.files[0]);
  };
  
  const handleUpload = async () => {
    if (!imageFile) {
      alert("Please select a file first.");
      return;
    }
    setLoading(true);
    try {
      const imageRef = ref(storage, `articles/${imageFile.name}_${Date.now()}`);
      await uploadBytes(imageRef, imageFile);
      const url = await getDownloadURL(imageRef);
      setImageUrl(url);
      alert("Image uploaded successfully!");
    } catch (error){
      alert("Upload failed.", error);
      alert("Upload failed: " + error.message);
    }
    finally{setLoading(false);}
    
  };
  

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Save article data to Firestore
    await addDoc(collection(db, "articles"), {
      title,
      abstract,
      content,
      tags,
      imageUrl,
      createdAt: new Date(),
    });

    setLoading(false);
    setTitle("");
    setAbstract("");
    setContent("");
    setTags("");
    setImageFile(null);
    setImageUrl("");
    alert("Article posted!");
  };

  return (
    <form className="form-section" onSubmit={handleSubmit}>
      <label>Title</label>
      <input
        type="text"
        value={title}
        placeholder="Enter a descriptive title"
        onChange={e => setTitle(e.target.value)}
        required
      />

      <label>Add an image:</label>
      <div className="image-upload-buttons">
        <input
          type="file"
          accept="image/*"
          onChange={handleBrowse}
          style={{ display: "none" }}
          id="imageInput"
        />
        <button
          type="button"
          className="browse-btn"
          onClick={() => document.getElementById('imageInput').click()}
        >
          Browse
        </button>
        <button
          type="button"
          className="upload-btn"
          onClick={handleUpload}
          disabled={!imageFile || loading}
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
        
      </div>
      {imageUrl && <p>Image uploaded: <a href={imageUrl} target="_blank" rel="noopener noreferrer">View</a></p>}

      <label>Abstract</label>
      <textarea
        value={abstract}
        placeholder="Enter a 1-paragraph abstract"
        onChange={e => setAbstract(e.target.value)}
        required
      />

      <label>Article Text</label>
      <textarea
        className="large"
        value={content}
        placeholder="Enter the main content of your article"
        onChange={e => setContent(e.target.value)}
        required
      />

      <label>Tags</label>
      <input
        type="text"
        value={tags}
        placeholder="Add up to 3 tags"
        onChange={e => setTags(e.target.value)}
      />

      <button type="submit" disabled={loading} className="post-btn">Post</button>
    </form>
  );
}

export default ArticleForm;
