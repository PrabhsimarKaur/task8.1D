// import React from "react";

// function QuestionForm() {
//   return (
//     <div className="form-section">
//       <label>Title</label>
//       <input
//         type="text"
//         placeholder="Start your question with how, what, why, etc."
//       />

//       <label>Abstract</label>
//       <input
//         type="text"
//         placeholder="enter a 1 paragraph abstract"
//       />

//       <label>Describe your problem</label>
//       <textarea className="large" placeholder="Describe your problem" />

//       <label>Tags</label>
//       <input
//         type="text"
//         placeholder="Please add up to 3 tags to describe what your question is about e.g., Java"
//       />
//     </div>
//   );
// }

// export default QuestionForm;


import React, { useState } from "react";
import { db } from "./firebase"; // Adjust path if needed
import { collection, addDoc } from "firebase/firestore";

function QuestionForm() {
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle form submission for questions
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    await addDoc(collection(db, "questions"), {
      title,
      abstract,
      description,
      tags,
      createdAt: new Date(),
    });

    setLoading(false);
    setTitle("");
    setAbstract("");
    setDescription("");
    setTags("");
    alert("Question posted!");
  };

  return (
    <form className="form-section" onSubmit={handleSubmit}>
      <label>Title</label>
      <input
        type="text"
        value={title}
        placeholder="Start your question with how, what, why, etc."
        onChange={e => setTitle(e.target.value)}
        required
      />

      <label>Abstract</label>
      <input
        type="text"
        value={abstract}
        placeholder="Enter a 1 paragraph abstract"
        onChange={e => setAbstract(e.target.value)}
        required
      />

      <label>Describe your problem</label>
      <textarea
        className="large"
        value={description}
        placeholder="Describe your problem"
        onChange={e => setDescription(e.target.value)}
        required
      />

      <label>Tags</label>
      <input
        type="text"
        value={tags}
        placeholder="Please add up to 3 tags to describe what your question is about e.g., Java"
        onChange={e => setTags(e.target.value)}
      />

      <button type="submit" disabled={loading} className="post-btn">Post</button>
    </form>
  );
}

export default QuestionForm;
