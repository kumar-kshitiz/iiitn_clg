import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateStudent: React.FC = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [documents, setDocuments] = useState([]);

  // Fetch uploaded documents
  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const res = await axios.get("http://localhost:3000/students/uploads");
      setDocuments(res.data);
    } catch (err) {
      console.error("Error fetching documents:", err);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!title || !description || !file) {
      alert("Please fill all fields and select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:3000/students/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("File uploaded successfully!");
      setTitle("");
      setDescription("");
      setFile(null);

      // Refresh document list
      setDocuments([...documents, res.data.document]);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this document?")) return;

    try {
      await axios.delete(`http://localhost:3000/students/uploads/${id}`);
      setDocuments(documents.filter((doc) => doc._id !== id));
      alert("Document deleted successfully!");
    } catch (error) {
      console.error("Error deleting document:", error);
    }
  };

  return (
    <div className="flex-1 p-8">
      <h2 className="text-xl font-semibold mb-4">Upload Student Document</h2>

      {/* Title Input */}
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />

      {/* Description Input */}
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />

      {/* File Upload */}
      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
        className="border p-2 rounded w-full mb-2"
      />

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Upload PDF
      </button>

      {/* Display Uploaded Documents */}
      <h3 className="text-lg font-semibold mt-6">Uploaded Documents</h3>
      {documents.length > 0 ? (
        <ul className="space-y-4 mt-4">
          {documents.map((doc) => (
            <li key={doc._id} className="border p-4 rounded-lg shadow flex justify-between items-center">
              <div>
                <h4 className="font-bold">{doc.title}</h4>
                <p className="text-gray-700">{doc.description}</p>
                <a
                  href={`http://localhost:3000/${doc.filePath}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  View PDF
                </a>
              </div>
              <button
                onClick={() => handleDelete(doc._id)}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 mt-2">No documents uploaded yet.</p>
      )}
    </div>
  );
};

export default UpdateStudent;
