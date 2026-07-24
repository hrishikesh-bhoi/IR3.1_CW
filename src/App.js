import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  return (
    <>
      <main className="container py-4">
        <h1>Latest Blogs</h1>
        <article>
          <h2>Blog 1</h2>
          <img
            src="https://placehold.co/500x200"
            alt="blog1"
            className="img-fluid rounded"
          />
          <p>posted on February 22, 2024 by John Doe</p>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since 1966, when designers at Letraset and James Mosley, the
            librarian at St Bride Printing Library in London, took a 1914 Cicero
            translation and scrambled it to make dummy text for Letraset's Body
            Type sheets. It has survived not only many decades, but also the
            leap into electronic typesetting, remaining essentially unchanged.
            It was popularised thanks to these sheets and more recently with
            desktop publishing software like Aldus PageMaker and Microsoft Word
            including versions of Lorem Ipsum.
          </p>
        </article>
        <article>
          <h2>Blog 2</h2>
          <img src="https://placehold.co/500x200" alt="blog2" className="img-fluid rounded" />
          <p>Posted on February 18, 2024 by Jane Smith</p>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since 1966, when designers at Letraset and James Mosley, the
            librarian at St Bride Printing Library in London, took a 1914 Cicero
            translation and scrambled it to make dummy text for Letraset's Body
            Type sheets. It has survived not only many decades, but also the
            leap into electronic typesetting, remaining essentially unchanged.
            It was popularised thanks to these sheets and more recently with
            desktop publishing software like Aldus PageMaker and Microsoft Word
            including versions of Lorem Ipsum.
          </p>
        </article>
      </main>
    </>
  );
}
