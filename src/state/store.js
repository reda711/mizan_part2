

export const state = {
  items: [],          // the list as returned by the server
  query: "",          // text typed in the search box
  status: "all",      // status filter: "all" or one real status
  sort: "title",      // "title" | "price" | "date"
  loading: false,     // a request is in progress
  error: null,        // the last { type, status, message }, or null
};