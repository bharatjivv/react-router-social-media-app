// import { useParams } from 'react-router-dom';
// import { useSelector } from 'react-redux';

// function DetailPage() {
//   const { id } = useParams();
//   const post = useSelector((state) =>
//     state.posts.items.find((item) => item.id === parseInt(id))
//   );

//   if (!post) return <p>Post not found</p>;

//   return (
//     <div className="detail-page">
//       <h1>{post.title}</h1>
//       <img src={`https://picsum.photos/200?random=${post.id}`} alt="Random" />
//       <p>{post.body}</p>
//       <p><strong>User ID:</strong> {post.userId}</p>
//     </div>
//   );
// }

// export default DetailPage;

import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

function DetailPage() {
  const { id } = useParams();
  const post = useSelector((state) =>
    state.posts.items.find((item) => item.id === parseInt(id))
  );

  const [activeTab, setActiveTab] = useState("detail"); // 'detail' or 'user'

  if (!post) return <p>Post not found</p>;

  return (
    <div className="detail-page">
      <h1>{post.title}</h1>

      <div className="detail-content">
        <div>
          <img
            src={`https://picsum.photos/200?random=${post.id}`}
            alt="Random"
            className="detail-image"
          />
        </div>
        <div>
          <div className="tab-buttons">
            <button
              className={activeTab === "detail" ? "active" : ""}
              onClick={() => setActiveTab("detail")}
            >
              Detail
            </button>

            <button
              className={activeTab === "user" ? "active" : ""}
              onClick={() => setActiveTab("user")}
            >
              User Info
            </button>
          </div>
        </div>
      </div>

      {activeTab === "detail" && (
        <div className="tab-content">
          <p>{post.body}</p>
        </div>
      )}

      {activeTab === "user" && (
        <div className="tab-content">
          <p>
            The post is created by user ID: <strong>{post.userId}</strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default DetailPage;
