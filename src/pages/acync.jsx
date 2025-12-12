import React, { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import {
  MenuItem,
  Select,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Checkbox,
} from "@mui/material";
import { counterStore } from "../store/todos";

const Async = observer(() => {
  const {
    data,
    getUsers,
    addUser,
    deleteUser,
    editUser,
    toggleStatus,
  } = counterStore;

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("all");

  const [newName, setNewName] = useState("");
  const [newStatus, setNewStatus] = useState(false);

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editStatus, setEditStatus] = useState(false);

  const [infoData, setInfoData] = useState(null);

  function handleAdd() {
    addUser({ name: newName, status: newStatus });
    setOpenAdd(false);
    setNewName("");
    setNewStatus(false);
  }

  function handleEdit() {
    editUser({ id: editId, name: editName, status: editStatus });
    setOpenEdit(false);
  }

  const filteredData = data
    .filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
    .filter((e) => {
      if (selected === "active") return e.status;
      if (selected === "inactive") return !e.status;
      return true;
    });

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => setOpenAdd(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Add
        </button>

        <TextField
          size="small"
          label="Search"
          value={search}
          className="flex-1"
          onChange={(e) => setSearch(e.target.value)}
        />

        <Select
          size="small"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="active">Active</MenuItem>
          <MenuItem value="inactive">Inactive</MenuItem>
        </Select>
      </div>

      <section className="grid gap-4">
        {filteredData.map((e) => (
          <div key={e.id} className="border p-4 rounded-xl shadow">
            <h3 className="text-xl font-semibold">{e.name}</h3>
            <p className="text-gray-600">{e.status ? "Active" : "Inactive"}</p>

            <div className="flex gap-3 mt-3">
              <button
                onClick={() => {
                  setEditId(e.id);
                  setEditName(e.name);
                  setEditStatus(e.status);
                  setOpenEdit(true);
                }}
                className="px-3 py-1 bg-yellow-500 text-white rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteUser(e.id)}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>

              <button
                onClick={() => {
                  setInfoData(e);
                  setOpenInfo(true);
                }}
                className="px-3 py-1 bg-gray-700 text-white rounded"
              >
                Info
              </button>

              <Checkbox checked={e.status} onChange={() => toggleStatus(e.id)} />
            </div>
          </div>
        ))}
      </section>

      <Dialog open={openAdd} onClose={() => setOpenAdd(false)}>
        <DialogTitle>Add User</DialogTitle>
        <DialogContent className="flex flex-col gap-4 mt-3">
          <TextField
            label="Name"
            fullWidth
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={newStatus}
              onChange={() => setNewStatus(!newStatus)}
            />
            Active
          </label>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Cancel</Button>
          <Button onClick={handleAdd}>Add</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openEdit} onClose={() => setOpenEdit(false)}>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent className="flex flex-col gap-4 mt-3">
          <TextField
            label="Name"
            fullWidth
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={editStatus}
              onChange={() => setEditStatus(!editStatus)}
            />
            Active
          </label>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
          <Button onClick={handleEdit}>Save</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openInfo} onClose={() => setOpenInfo(false)}>
        <DialogTitle>User Info</DialogTitle>
        <DialogContent className="flex flex-col gap-2 mt-3 text-lg">
          {infoData && (
            <>
              <p>Name: {infoData.name}</p>
              <p>Status: {infoData.status ? "Active" : "Inactive"}</p>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenInfo(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </main>
  );
});

export default Async;
