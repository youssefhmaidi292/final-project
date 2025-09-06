import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Allcom({ productId,comments, setComments }) {

  const [text, setText] = useState("");
  const [liked, setLiked] = useState({});
  const token = localStorage.getItem("token");
  const [show, setShow] = useState(false);
  const [editable, seteditable] = useState(null);
  const [edittext, setEdittext] = useState("");

  useEffect(() => {
    if (token) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [token]);

  useEffect(() => {
    fetchComments();
  }, [productId]);

  const fetchComments = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/comment/product/${productId}`,
        {
          headers: { Authorization: `${token}` },
        }
      );
      setComments(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLike = (commentId) => {
    setLiked((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  const handleDelete = async (commentId) => {
    try {
      await axios.delete(`http://localhost:5000/api/comment/${commentId}`, {
        headers: { Authorization: `${token}` },
      });
      setComments((prev) => prev.filter((c) => c._id !== commentId));
      toast.success("Comment deleted");
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (commentId) => {
    if (!edittext.trim()) return;
    try {
      console.log(edittext,commentId)
      const res = await axios.put(
        `http://localhost:5000/api/comment/${commentId}`,
        { comment: edittext },
        { headers: { Authorization: `${token}` } }
      );

      const updated = res.data.data;
      setComments((prev) =>
        prev.map((c) =>
          c._id === updated._id ? { ...c, comment: updated.comment } : c
        )
      );

      toast.success("Comment updated");
      seteditable(null);
      setEdittext("");
      fetchComments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="coms">
      <h4>All comments</h4>
      {comments.map((comment) => (
        <div className="com" key={comment._id}>
          <p>
            User: <strong>{comment.user.name}</strong>
          </p>
          {editable === comment._id ? (
            <input
              type="text"
              value={edittext}
              onChange={(e) => setEdittext(e.target.value)}
            />
          ) : (
            <p>
              Comment: <strong>{comment.comment}</strong>
            </p>
          )}

          <button onClick={() => handleLike(comment._id)}>
            <i
              className="fa-solid fa-thumbs-up"
              style={{ color: liked[comment._id] ? "red" : "black" }}
            ></i>
          </button>
          {show && (
            <>
              {editable === comment._id ? (
                <>
                  <button onClick={() => handleUpdate(comment._id)}>
                    Save
                  </button>
                  <button onClick={() => seteditable(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      seteditable(comment._id);
                      setEdittext(comment.comment);
                    }}
                  >
                    Update
                  </button>
                  <button onClick={() => handleDelete(comment._id)}>
                    Delete
                  </button>
                </>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default Allcom;
