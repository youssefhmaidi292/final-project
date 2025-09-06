import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "../styles/Comments.css";

function Comments({ productId, user,comments,setComments }) {
  const [text, setText] = useState("");
  const [comment, setComment] = useState(null); 
  const token = localStorage.getItem("token");
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);

  useEffect(() => {
    const fetchUserComment = async () => {
      if (!token || !user?._id) return;
      try {
      const userComment=comments.find(
          (c) => c.user._id === user._id
        );


        if (userComment) {
          setComment(userComment);
          setAlreadySubmitted(true);
        } else {
          setAlreadySubmitted(false);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchUserComment();
  }, [productId, token, user]);

  const handleAdd = async () => {
    try {
      const res = await axios.post(
        `http://localhost:5000/api/comment/`,
        { comment:text, product:productId },
        { headers: { Authorization: `${token}` }}
      );

      setComment(res.data.data);
      setAlreadySubmitted(true);
      setComments((prev) => [...prev, res.data.data]);
      setText("");
      toast.success("Comment added");
    } catch (err) {
  if ( err.response.data.status === 'fail') {
    toast.error("User already commented on this product");
  } else {
    toast.error("Failed to submit comment");
  }
  console.error(err);
}

  };


  return (
    <div className="comme">
      {!alreadySubmitted ? (
        <>
          <h3>Leave a Comment</h3>
          <textarea
            value={text}
            placeholder="Write a comment"
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={handleAdd}>Add Comment</button>
        </>
      ) : (
        <>
          <h4>You already commented:</h4>
          <p><strong>{comment?.comment}</strong></p>
        </>
      )}
    </div>
  );
}

export default Comments;
