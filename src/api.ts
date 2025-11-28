import type { TAuthor } from "./types";

const api = {
  post: async (key: string, authorData: TAuthor) => {
    return new Promise<{ status: number; data: TAuthor[] }>(
      (resolve, reject) => {
        setTimeout(() => {
          if (!authorData || typeof authorData !== "object") {
            return reject({
              status: 400,
              error: "Invalid author data",
            });
          }

          try {
            const rawData = localStorage.getItem(key);

            let updatedData: TAuthor[] = [];

            if (rawData) {
              try {
                updatedData = JSON.parse(rawData);
                if (!Array.isArray(updatedData)) {
                  throw new Error("Data is not an array");
                }
              } catch (error: unknown) {
                return reject({
                  status: 500,
                  error: "Corrupted localStorage data",
                });
              }
            }
            // add new author entry
            updatedData.push(authorData);

            try {
              localStorage.setItem(key, JSON.stringify(updatedData));
            } catch (error) {
              return reject({
                status: 507,
                error: "LocalStorage quota exceeded",
              });
            }

            resolve({ status: 201, data: updatedData });
          } catch (error) {
            reject({
              status: 500,
              error: "Unexpected error during POST",
            });
          }
        }, 800);
      }
    );
  },

  get: async (key: string) => {
    return new Promise<{ status: number; data: TAuthor[] }>(
      (resolve, reject) => {
        setTimeout(() => {
          try {
            const rawData = localStorage.getItem(key);

            if (!rawData) {
              return reject({
                status: 404,
                error: "No data found for this key",
              });
            }

            let parsed: TAuthor[];

            try {
              parsed = JSON.parse(rawData);
              if (!Array.isArray(parsed)) {
                throw new Error("Data is not an array");
              }
            } catch (err) {
              return reject({
                status: 500,
                error: "Corrupted localStorage data",
              });
            }

            resolve({
              status: 200,
              data: parsed,
            });
          } catch (err) {
            reject({
              status: 500,
              error: "Unexpected error during GET",
            });
          }
        }, 500);
      }
    );
  },
};

export default api;
