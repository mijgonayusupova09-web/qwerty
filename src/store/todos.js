import { makeAutoObservable, runInAction } from "mobx";

class CounterStore {
  data = [];
  dataById = null;

  api = "https://6939486cc8d59937aa0725dd.mockapi.io/users";

  constructor() {
    makeAutoObservable(this);
    this.getUsers();
  }

  async getUsers() {
    try {
      const response = await fetch(this.api);
      const users = await response.json();

      runInAction(() => {
        this.data = users;
      });
    } catch (error) {
      console.error(error);
    }
  }

  async getById(id) {
    try {
      const response = await fetch(`${this.api}/${id}`);
      const user = await response.json();

      runInAction(() => {
        this.dataById = user;
      });
    } catch (error) {
      console.error(error);
    }
  }

  async deleteUser(id) {
    try {
      await fetch(`${this.api}/${id}`, { method: "DELETE" });
      this.getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  async addUser(user) {
    try {
      await fetch(this.api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      this.getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  async editUser(user) {
    try {
      await fetch(`${this.api}/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      this.getUsers();
    } catch (error) {
      console.error(error);
    }
  }

  async toggleStatus(id) {
    try {
      const user = this.data.find((u) => u.id === id);

      await fetch(`${this.api}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...user, status: !user.status }),
      });

      this.getUsers();
    } catch (error) {
      console.error(error);
    }
  }
}

export const counterStore = new CounterStore();
