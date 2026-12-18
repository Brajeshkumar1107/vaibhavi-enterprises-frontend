
import "./Document.css";

const documents = [
  {
    id: 1,
    number: "01",
    title: "Sales Order Copy",
    description: "Sales order copy issued by the colliery for each coal lift.",
  },
  {
    id: 2,
    number: "02",
    title: "GST Registration",
    description: "Company GST registration details for business verification.",
  },
  {
    id: 3,
    number: "03",
    title: "Transport Authorization",
    description: "Authorization letter for the designated transportation partner.",
  },
  {
    id: 4,
    number: "04",
    title: "Quality Test Reports",
    description: "Quality test reports available for respective consignments.",
  },
];

function Documents() {
  return (
    <section className="documents" id="documents">
      <div className="documents-container">

        <div className="documents-heading">
          <span>OUR DOCUMENTS</span>
          <h2>Compliance on Record</h2>
          <p>
            Essential business and transportation documents
            supporting transparent coal supply operations.
          </p>
        </div>

        <div className="documents-grid">
          {documents.map((document) => (
            <article className="document-card" key={document.id}>
              <div className="document-number">
                {document.number}
              </div>

              <div className="document-info">
                <h3>{document.title}</h3>
                <p>{document.description}</p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Documents;
