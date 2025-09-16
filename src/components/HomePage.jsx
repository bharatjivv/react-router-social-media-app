// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchPosts } from "../features/posts/postsSlice";
// import { Link } from "react-router-dom";

// function HomePage() {
//   const dispatch = useDispatch();
//   const { items, loading } = useSelector((state) => state.posts);

//   useEffect(() => {
//     dispatch(fetchPosts());
//   }, [dispatch]);

//   const [search, setSearch] = useState("");

//   const filteredPosts = items.filter(
//     (post) =>
//       post.title.toLowerCase().includes(search.toLowerCase()) ||
//       post.body.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="wrapper">
//       <div className="posts-container">
//         <h1>Social Media for Travellers</h1>
//         <input
//           type="text"
//           placeholder="🔎Search here..."
//           className="search-bar"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         {loading ? (
//           <p>Loading posts...</p>
//         ) : (
//           <div className="posts-grid">
//             {items.map((post) => (
//               <div key={post.id} className="post-card">
//                 <img
//                   src={`https://picsum.photos/200?random=${post.id}`}
//                   alt="Random"
//                 />
//                 <h3>{post.title}</h3>
//                 <p>
//                   {post.body.length > 100
//                     ? `${post.body.substring(0, 100)}...`
//                     : post.body}
//                 </p>
//                 <Link to={`/item/${post.id}`}>
//                   <span className="read-more-text">Read More...</span>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         )}

//         {filteredPosts.length === 0 && <p>No posts found.</p>}
//       </div>
//     </div>
//   );
// }

// export default HomePage;


import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../features/posts/postsSlice';
import { Link } from 'react-router-dom';

function HomePage() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.posts);

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  // Filter posts based on search query (case-insensitive match in title or body)
  const filteredPosts = items.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <h1>Social Media for Travellers</h1>

      <input
        type="text"
        placeholder="🔎Search here..."
        className="search-bar"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {loading ? (
        <p>Loading posts...</p>
      ) : (
        <div className="posts-grid">
          {filteredPosts.map((post) => (
            <div key={post.id} className="post-card">
              <img
                src={`https://picsum.photos/200?random=${post.id}`}
                alt="Random"
              />
              <h3>{post.title}</h3>
              <p>
                {post.body.length > 100
                  ? `${post.body.substring(0, 100)}...`
                  : post.body}
              </p>
              <Link to={`/item/${post.id}`} className="read-more-text">
                Read More...
              </Link>
            </div>
          ))}

          {filteredPosts.length === 0 && (
            <p>No posts match your search.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default HomePage;
