
import { useState } from "react";
import "./Admin.css";

const initialForm = {
  sub_area_manager: "",
  colliery: "",
  area: "",
  sales_order_number: "",
  date: "",
  quantity: "",
  coal_type: "",
  transport_partner: "",
};

function Admin() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const [year, month, day] = formData.date.split("-");

      const requestData = {
        ...formData,
        date: `${day}-${month}-${year}`,
      };

      const API_BASE_URL =
        import.meta.env.VITE_API_BASE_URL ||
        "https://vaibhavi-enterprises-backend.onrender.com";

      const response = await fetch(
        `${API_BASE_URL}/authorization/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.detail || "PDF generation failed."
        );
      }

      const pdfBlob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(pdfBlob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "authorization_letter.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(downloadUrl);

      setMessage("Authorization PDF generated successfully!");
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      name: "sub_area_manager",
      label: "Sub Area Manager",
      placeholder: "Enter Sub Area Manager",
    },
    {
      name: "colliery",
      label: "Colliery",
      placeholder: "Enter Colliery Name",
    },
    {
      name: "area",
      label: "Area",
      placeholder: "Enter Area",
    },
    {
      name: "sales_order_number",
      label: "Sales Order Number",
      placeholder: "Enter Sales Order Number",
    },
    {
      name: "date",
      label: "Date",
      type: "date",
    },
    {
      name: "quantity",
      label: "Quantity (MT)",
      placeholder: "Enter Quantity",
      type: "number",
    },
    {
      name: "coal_type",
      label: "Coal Type",
      placeholder: "Enter Coal Type",
    },
    {
      name: "transport_partner",
      label: "Transport Partner Name",
      placeholder: "Enter Transport Partner Name",
    },
  ];

  return (
    <div className="admin-page">
      <div className="admin-container">
        <div className="admin-header">
          <p className="admin-brand">VAIBHAVI ENTERPRISES</p>
          <h1>Coal Delivery Authorization</h1>
          <p>Generate Coal Delivery Authorization Letters</p>
        </div>

        <form className="authorization-form" onSubmit={handleSubmit}>
          <h2>Authorization Details</h2>

          <div className="form-grid">
            {fields.map((field) => (
              <div className="form-group" key={field.name}>
                <label htmlFor={field.name}>
                  {field.label}
                </label>

                <input
                  id={field.name}
                  name={field.name}
                  type={field.type || "text"}
                  placeholder={field.placeholder || ""}
                  value={formData[field.name]}
                  onChange={handleChange}
                  min={field.type === "number" ? "0.01" : undefined}
                  step={field.type === "number" ? "any" : undefined}
                  required
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="generate-button"
            disabled={loading}
          >
            {loading
              ? "Generating PDF..."
              : "Generate Authorization PDF"}
          </button>

          {message && (
            <p className="admin-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Admin;
