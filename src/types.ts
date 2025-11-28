export type TAuthor = {
  authorId: string;
  name: string;
  mobileNumber: number;
};

export type FetchStatus = "idle" | "fetching" | "failed" | "fetched";

export type FormStatus = "idle" | "submitting" | "submitted" | "failed";
