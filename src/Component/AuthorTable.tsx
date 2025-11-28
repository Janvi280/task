import type { TAuthor, FetchStatus } from "../types";

interface Props {
  authorData: TAuthor[];
  fetchStatus: FetchStatus;
  errorMessage: string | null;
}

export const AuthorTable = ({
  authorData,
  fetchStatus,
  errorMessage,
}: Props) => {
  if (fetchStatus === "fetching") return <p>Loading...</p>;
  if (errorMessage) return <p>Error: {errorMessage}</p>;

  return (
    <div style={{ marginTop: 30 }}>
      <h3>Author Table</h3>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Sr No.</th>
            <th>Author ID</th>
            <th>Name</th>
            <th>Mobile</th>
          </tr>
        </thead>

        <tbody>
          {authorData.map((author, index) => (
            <tr key={author.authorId}>
              <td>{index + 1}</td>
              <td>{author.authorId}</td>
              <td>{author.name}</td>
              <td>{author.mobileNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
