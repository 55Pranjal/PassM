import React from "react";
import { useRef, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
const Manager = () => {
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);

  const getPassword = async () => {
    let req = await fetch("http://localhost:3000/");
    let passwords = await req.json();
    console.log(passwords);
    setpasswordArray(passwords);
  };

  useEffect(() => {
    getPassword();
  }, []);

  const copyText = (text) => {
    alert("Copied to Clipboard");
    navigator.clipboard.writeText(text);
  };

  const ref = useRef();
  const passwordRef = useRef();
  const showPassword = () => {
    if (ref.current.src.includes("icons/eye-off.png")) {
      ref.current.src = "icons/eye.png";
      passwordRef.current.type = "password";
    } else {
      ref.current.src = "icons/eye-off.png";
      passwordRef.current.type = "text";
    }
  };

  const savePassword = async () => {
    if (
      form.site.length > 3 &&
      form.username.length > 3 &&
      form.password.length > 3
    ) {
      let newId = form.id ? form.id : uuidv4(); // reuse id if editing, else new one

      // If editing, delete old entry first
      if (form.id) {
        await fetch("http://localhost:3000/", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: form.id }),
        });
      }

      let newEntry = { ...form, id: newId };

      setpasswordArray([...passwordArray, newEntry]);

      await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEntry),
      });

      setform({ site: "", username: "", password: "" });
    } else {
      alert("The credentials should contain more than 3 characters");
    }
  };

  // const savePassword = async () => {
  //   if (
  //     form.site.length > 3 &&
  //     form.username.length > 3 &&
  //     form.password.length > 3
  //   ) {
  //     await fetch("https://localhost:3000/", {
  //       method: "DELETE",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ id: form.id }),
  //     });

  //     setpasswordArray([...passwordArray, { ...form, id: uuidv4() }]);
  //     await fetch("https://localhost:3000/", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ ...form, id: uuidv4() }),
  //     });
  //     setform({ site: "", username: "", password: "" });
  //   } else {
  //     alert("The credentials should contain more than 3 characters");
  //   }
  // };

  // const deletePassword = async (id) => {
  //   let c = confirm("Do you really want to delete these credentials?");
  //   if (c) {
  //     setpasswordArray(passwordArray.filter((item) => item.id !== id));
  //     let res = await fetch("https://localhost:3000/", {
  //       method: "DELETE",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ id }),
  //     });
  //   }
  // };

  const deletePassword = async (id) => {
    let c = confirm("Do you really want to delete these credentials?");
    if (c) {
      setpasswordArray(passwordArray.filter((item) => item.id !== id));

      let res = await fetch(`http://localhost:3000/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        alert("Failed to delete from database");
      }
    }
  };

  const editPassword = (id) => {
    let c = confirm("Do you really want to edit these credentials?");
    if (c) {
      setform({ ...passwordArray.filter((i) => i.id === id)[0], id: id });
      setpasswordArray(passwordArray.filter((item) => item.id !== id));
    }
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="absolute inset-0 -z-10 h-full w-full ">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div>
      </div>
      <div className="p-3 md:p-0 md:mycontainer">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-700"> &lt;</span>
          Pass
          <span className="text-green-500">M/&gt;</span>
        </h1>
        <p className="text-green-900 text-lg text-center">
          Your own Password Manager
        </p>
        <div className="text-black flex flex-col p-4 gap-8 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter Website URL"
            className="rounded-full border border-green-500 w-full px-4 py-1"
            type="text"
            name="site"
            id="site"
          />
          <div className="flex md:flex-row flex-col w-full justify-between gap-8">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full border border-green-500 w-full px-4 py-1"
              type="text"
              name="username"
              id="username"
            />
            <div className="relative ">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-500 w-full px-4 py-1"
                type="password"
                name="password"
                id="password"
              />
              <span
                className="absolute right-0 top-0 cursor-pointer"
                onClick={showPassword}
              >
                <img
                  ref={ref}
                  className="p-1.5"
                  src="icons/eye.png"
                  alt="eye"
                />
              </span>
            </div>
          </div>
          <button
            onClick={savePassword}
            className="flex justify-center item-center bg-green-500 rounded-full gap-2 px-4 py-2 w-fit hover:opacity-[85%] border border-green-900"
          >
            <lord-icon
              src="https://cdn.lordicon.com/sbnjyzil.json"
              trigger="hover"
              colors="primary:#000000,secondary:#242424"
            ></lord-icon>
            <p className="mt-1 ml-1 font-semibold">Save</p>
          </button>
        </div>

        <div className="passwords">
          <h2 className="font-bold text-xl py-4">Your Credentials</h2>
          {passwordArray.length === 0 && <div>No Passwords To Show</div>}
          {passwordArray.length !== 0 && (
            <table className="table-auto w-full overflow-hidden rounded-md mb-10">
              <thead className="bg-green-800 text-white">
                <tr>
                  <th className="py-2">Site</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Password</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-green-100">
                {passwordArray.map((item, index) => {
                  return (
                    <tr key={index}>
                      <td className=" text-center  py-2 border border-white">
                        <div className="flex items-center justify-center">
                          <a href={item.site} target="_blank">
                            {item.site}
                          </a>
                          <div
                            onClick={() => {
                              copyText(item.site);
                            }}
                          >
                            <img
                              className="invert cursor-pointer ml-1"
                              src="icons/copy.png"
                              alt=""
                            />{" "}
                          </div>
                        </div>
                      </td>
                      <td className=" text-center  py-2 border border-white">
                        <div className="flex items-center justify-center">
                          {item.username}
                          <div
                            onClick={() => {
                              copyText(item.username);
                            }}
                          >
                            <img
                              className="invert cursor-pointer ml-1"
                              src="icons/copy.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </td>
                      <td className=" text-center py-2 border border-white">
                        <div className="flex items-center justify-center">
                          {"*".repeat(item.password.length)}
                          <div
                            onClick={() => {
                              copyText(item.password);
                            }}
                          >
                            <img
                              className="invert cursor-pointer ml-1"
                              src="icons/copy.png"
                              alt=""
                            />
                          </div>
                        </div>
                      </td>
                      <td className=" text-center py-2 border border-white">
                        <div className="flex justify-evenly">
                          <span
                            className="cursor-pointer"
                            onClick={() => {
                              deletePassword(item.id);
                            }}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/jzinekkv.json"
                              trigger="hover"
                              colors="primary:#121331,secondary:#000000"
                            ></lord-icon>
                          </span>
                          <span
                            className="cursor-pointer"
                            onClick={() => {
                              editPassword(item.id);
                            }}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/exymduqj.json"
                              trigger="hover"
                              colors="primary:#121331,secondary:#000000"
                            ></lord-icon>
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
