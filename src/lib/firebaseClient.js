import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";

class FirebaseTableQuery {
  constructor(tableName) {
    this.tableName = tableName;
    this.filters = [];
    this.operation = "select";
    this.insertPayload = null;
    this.updatePayload = null;
    this.expectSingle = false;
    this.orderByField = null;
    this.orderByAscending = true;
    this.limitCount = null;
  }

  select() {
    return this;
  }

  insert(payload) {
    this.operation = "insert";
    this.insertPayload = payload;
    return this;
  }

  update(payload) {
    this.operation = "update";
    this.updatePayload = payload;
    return this;
  }

  delete() {
    this.operation = "delete";
    return this;
  }

  eq(field, value) {
    this.filters.push({ type: "eq", field, value });
    return this;
  }

  in(field, values) {
    this.filters.push({ type: "in", field, value: values });
    return this;
  }

  order(field, { ascending = true } = {}) {
    this.orderByField = field;
    this.orderByAscending = ascending;
    return this;
  }

  limit(count) {
    this.limitCount = count;
    return this;
  }

  async single() {
    this.expectSingle = true;
    const result = await this.execute();

    if (this.operation === "insert" && Array.isArray(result.data)) {
      return { data: result.data[0] || null, error: result.error };
    }
    return result;
  }

  then(resolve, reject) {
    return this.execute().then(resolve, reject);
  }

  async execute() {
    try {
      if (this.operation === "insert") return this.executeInsert();
      if (this.operation === "update") return this.executeUpdate();
      if (this.operation === "delete") return this.executeDelete();
      return this.executeSelect();
    } catch (error) {
      return { data: null, error };
    }
  }

  normalizeRow(rowId, rowData) {
    return {
      id: rowData?.id || rowId,
      ...rowData,
    };
  }

  async buildQuerySnapshot() {
    const colRef = collection(db, this.tableName);
    const clauses = [];

    for (const f of this.filters) {
      if (f.type === "eq") clauses.push(where(f.field, "==", f.value));
      if (f.type === "in") clauses.push(where(f.field, "in", f.value));
    }

    return getDocs(query(colRef, ...clauses));
  }

  async executeSelect() {
    const snap = await this.buildQuerySnapshot();
    let rows = snap.docs.map((d) => this.normalizeRow(d.id, d.data()));

    // Sort/limit in-memory to avoid Firestore composite index requirements.
    if (this.orderByField) {
      const dir = this.orderByAscending ? 1 : -1;
      rows = rows.slice().sort((a, b) => {
        const av = a?.[this.orderByField];
        const bv = b?.[this.orderByField];
        if (av == null && bv == null) return 0;
        if (av == null) return 1;
        if (bv == null) return -1;
        return av > bv ? dir : av < bv ? -dir : 0;
      });
    }

    if (typeof this.limitCount === "number") {
      rows = rows.slice(0, this.limitCount);
    }

    if (this.expectSingle) {
      if (rows.length === 0) return { data: null, error: new Error("No rows found") };
      if (rows.length > 1) return { data: null, error: new Error("Multiple rows found") };
      return { data: rows[0], error: null };
    }

    return { data: rows, error: null };
  }

  async executeInsert() {
    const payload = Array.isArray(this.insertPayload) ? this.insertPayload : [this.insertPayload];
    const inserted = [];

    for (const row of payload) {
      if (!row) continue;
      if (row.id) {
        await setDoc(doc(db, this.tableName, row.id), row, { merge: true });
        inserted.push(row);
      } else {
        const ref = await addDoc(collection(db, this.tableName), row);
        const normalized = { ...row, id: ref.id };
        await setDoc(doc(db, this.tableName, ref.id), normalized, { merge: true });
        inserted.push(normalized);
      }
    }

    return { data: inserted, error: null };
  }

  async executeUpdate() {
    const snap = await this.buildQuerySnapshot();
    const updated = [];

    for (const d of snap.docs) {
      await updateDoc(doc(db, this.tableName, d.id), this.updatePayload || {});
      updated.push(this.normalizeRow(d.id, { ...d.data(), ...(this.updatePayload || {}) }));
    }

    return { data: updated, error: null };
  }

  async executeDelete() {
    const snap = await this.buildQuerySnapshot();
    for (const d of snap.docs) {
      await deleteDoc(doc(db, this.tableName, d.id));
    }
    return { data: null, error: null };
  }
}

export const firebaseClient = {
  from(tableName) {
    return new FirebaseTableQuery(tableName);
  },
};
