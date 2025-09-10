import { BaseFetch } from "../main-model"
export default class CaseModel extends BaseFetch {
  getCaseBy = (data) =>
    this.authFetch({
      url: "case/getCaseBy",
      method: "POST",
      body: JSON.stringify(data),
    })
  getCaseById = (data) =>
    this.authFetch({
      url: "case/getCaseById",
      method: "POST",
      body: JSON.stringify(data),
    })
  updateCaseById = (data) =>
    this.authFetch({
      url: "case/updateCaseById",
      method: "POST",
      body: JSON.stringify(data),
    })
  insertCase = (data) =>
    this.authFetch({
      url: "case/insertCase",
      method: "POST",
      body: JSON.stringify(data),
    })
  deleteCaseById = (data) =>
    this.authFetch({
      url: "case/deleteCaseById",
      method: "POST",
      body: JSON.stringify(data),
    })
}
