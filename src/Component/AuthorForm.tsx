import { useState } from "react";
import type { FormStatus, TAuthor } from "../types";

interface Props {
  addAuthor: (author: TAuthor) => Promise<{
    status: number;
    data: TAuthor[];
  }>;
  authorData: TAuthor[];
  onSuccess: () => void;
}

export const AuthorForm = ({ addAuthor, onSuccess, authorData }: Props) => {
  const [author, setAuthor] = useState<TAuthor>({
    authorId: "",
    mobileNumber: 0,
    name: "",
  });

  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof TAuthor, string>>>(
    {}
  );

  const validate = () => {
    const newErrors: Partial<Record<keyof TAuthor, string>> = {};

    // Required validations
    if (!author.name.trim()) newErrors.name = "Name is required";
    if (!author.authorId.trim()) newErrors.authorId = "Author ID is required";

    if (!author.mobileNumber || author.mobileNumber.toString().length < 10)
      newErrors.mobileNumber = "Valid mobile number is required";

    // check the record unique validations
    const isDuplicateName = authorData.some(
      (a) => a.name.trim().toLowerCase() === author.name.toLowerCase().trim()
    );

    if (isDuplicateName) newErrors.name = "Name must be unique";

    const isDuplicateId = authorData.some(
      (a) =>
        a.authorId.trim().toLowerCase() === author.authorId.toLowerCase().trim()
    );

    if (isDuplicateId) newErrors.authorId = "Author ID must be unique";

    const isDuplicateMobile = authorData.some(
      (a) => a.mobileNumber === author.mobileNumber
    );

    if (isDuplicateMobile)
      newErrors.mobileNumber = "Mobile number must be unique";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setAuthor((prev) => ({
      ...prev,
      [name]: name === "mobileNumber" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setFormStatus("submitting");

    try {
      await addAuthor(author);
      setFormStatus("submitted");

      setAuthor({ authorId: "", mobileNumber: 0, name: "" });
      setErrors({});
      onSuccess(); // close the form on success
    } catch {
      setFormStatus("failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
      <h3>Add Author</h3>

      <div>
        <label>Name:</label>
        <input name="name" value={author.name} onChange={handleChange} />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
      </div>

      <div>
        <label>Author ID:</label>
        <input
          name="authorId"
          value={author.authorId}
          onChange={handleChange}
        />
        {errors.authorId && <p style={{ color: "red" }}>{errors.authorId}</p>}
      </div>

      <div>
        <label>Mobile Number:</label>
        <input
          type="number"
          name="mobileNumber"
          value={author.mobileNumber || ""}
          onChange={handleChange}
        />
        {errors.mobileNumber && (
          <p style={{ color: "red" }}>{errors.mobileNumber}</p>
        )}
      </div>

      <button type="submit" disabled={formStatus === "submitting"}>
        {formStatus === "submitting" ? "Submitting..." : "Add Author"}
      </button>
    </form>
  );
};
