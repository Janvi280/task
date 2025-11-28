import { useState } from "react";
import useAuthorData from "../hooks/useAuthorData";
import { AuthorForm } from "./AuthorForm";
import { AuthorTable } from "./AuthorTable";

export const AuthorManager = () => {
  const [showForm, setShowForm] = useState(false);

  const { authorData, addAuthor, fetchStatus, errorMessage } = useAuthorData();

  return (
    <div>
      <h2>Author Manager</h2>

      <button onClick={() => setShowForm((prev) => !prev)}>
        {showForm ? "Close Form" : "Add New Author"}
      </button>

      {showForm && (
        <AuthorForm
          addAuthor={addAuthor}
          onSuccess={() => setShowForm(false)}
          authorData={authorData}
        />
      )}

      <AuthorTable
        authorData={authorData}
        fetchStatus={fetchStatus}
        errorMessage={errorMessage}
      />
    </div>
  );
};
