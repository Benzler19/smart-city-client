import { BaseFetch } from "../main-model";
export default class BorrowModel extends BaseFetch {
    getBorrowBy = (data) =>
    this.authFetch({
      url: "borrow/getBorrowBy",
      method: "POST",
      body: JSON.stringify(data),
    });
    getBorrowById = (data) =>
    this.authFetch({
      url: "borrow/getBorrowById",
      method: "POST",
      body: JSON.stringify(data),
    });
    getBorrowByMemberId = (data) =>
      this.authFetch({
        url: "borrow/getBorrowByMemberId",
        method: "POST",
        body: JSON.stringify(data),
      });
    insertBorrow = (data) =>
    this.authFetch({
      url: "borrow/insertBorrow",
      method: "POST",
      body: JSON.stringify(data),
    });
    updateBorrowById = (data) =>
    this.authFetch({
      url: "borrow/updateBorrowById",
      method: "POST",
      body: JSON.stringify(data),
    });
    deleteBorrowById = (data) =>
    this.authFetch({
      url: "borrow/deleteBorrowById",
      method: "POST",
      body: JSON.stringify(data),
    });
    getBorrowLateBy = (data) =>
      this.authFetch({
        url: "borrow/getBorrowLateBy",
        method: "POST",
        body: JSON.stringify(data),
      });
      updateCheckPlayById = (data) =>
        this.authFetch({
          url: "borrow/updateCheckPlayById",
          method: "POST",
          body: JSON.stringify(data),
        });
}
