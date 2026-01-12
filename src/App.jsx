import { Routes, Route, Link, useParams } from "react-router-dom";

const posts = [
  { id: 1, title: "React Basics", content: "This is React basics post" },
  { id: 2, title: "React Router", content: "This is Router post" },
  { id: 3, title: "Javascript", content: "This is Javascript post" },
  { id: 4, title: "Html", content: "This is Html post" },
];

function BlogList() {
  return (
    <>
      <h2>Blog</h2>
      {posts.map((post) => (
        <p key={post.id}>
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </p>
      ))}
    </>
  );
}

function PostDetails() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  return (
    <>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<BlogList />} />
      <Route path="/post/:id" element={<PostDetails />} />
    </Routes>
  );
}

export default App;
