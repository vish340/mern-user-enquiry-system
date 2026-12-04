import React, { useState, useEffect, useCallback } from 'react'
import { Button, Label, TextInput, Textarea } from 'flowbite-react'
import Swal from 'sweetalert2/dist/sweetalert2.js'
import axios from 'axios'

const API = 'http://localhost:8000/api/website/enquiry';

function Enquiry() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [enquiryList, setEnquiryList] = useState([]);

  const [editId, setEditId] = useState(null);

  const [saving, setSaving] = useState(false);


  // Get input values

  let getValue = (e) => {

    let inputName = e.target.name;
    let inputValue = e.target.value;

    setFormData((oldData) => ({
      ...oldData,
      [inputName]: inputValue
    }));

  };


  // Get all enquiries

  const getEnquiry = useCallback(() => {

    return axios.get(`${API}/list`)
      .then((res) => {

        if (res.data.status === 1) {
          setEnquiryList(res.data.data);
        }

      })
      .catch((err) => {
        console.log(err.response?.data || err.message);
      });

  }, []);


  // Load data when page opens

  useEffect(() => {
    getEnquiry();
  }, [getEnquiry]);


  // Clear form

  let resetForm = () => {

    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });

    setEditId(null);

  };


  // Save and Update Enquiry

  let saveEnquiry = async (e) => {

    e.preventDefault();

    setSaving(true);

    try {

      let res;

      if (editId) {

        res = await axios.put(
          `${API}/update/${editId}`,
          formData
        );

      } else {

        res = await axios.post(
          `${API}/insert`,
          formData
        );

      }

      console.log(res.data);

      if (res.data.status === 1) {

        resetForm();

        await getEnquiry();

      } else {
        alert(res.data.message);
      }

    } catch (err) {

      console.log(err.response?.data || err.message);

      alert(err.response?.data?.message || err.message);

    } finally {
      setSaving(false);
    }

  };


  // Delete Enquiry

  let deleteEnquiry = (id) => {

    if (!window.confirm('Are you sure you want to delete this enquiry?')) {
      return;
    }

    axios.delete(`${API}/delete/${id}`)
      .then((res) => {

        if (res.data.status === 1) {

          if (editId === id) {
            resetForm();
          }

          getEnquiry();

        } else {
          alert(res.data.message);
        }

      })
      .catch((err) => {
        alert(err.response?.data?.message || err.message);
      });

  };


  // Edit Enquiry

  let editEnquiry = (item) => {

    setEditId(item._id);

    setFormData({
      name: item.name ?? '',
      email: item.email ?? '',
      phone: item.phone ?? '',
      message: item.message ?? ''
    });

  };


  return (

    <div className="min-h-screen bg-white text-gray-900">

      <h1 className="text-[40px] text-center font-bold py-5">
        User Enquiry
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[30%_1fr] gap-8 px-5 items-start">

        {/* Enquiry Form */}

        <div className="bg-gray-200 p-5">

          <h2 className="text-[22px] font-bold mb-4">

            {editId ? 'Update Enquiry' : 'Enquiry Form'}

          </h2>

          <form
            onSubmit={saveEnquiry}
            className="flex flex-col gap-4"
          >

            <div>
              <Label htmlFor="name" className="!text-gray-900 font-semibold"> Your Name</Label>

              <TextInput
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={getValue}
                placeholder="Enter Your Name"
                required
              />
            </div>

            <div>
             <Label htmlFor="email" className="!text-gray-900 font-semibold">
                Your Email
            </Label>

              <TextInput
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={getValue}
                placeholder="Enter Your Email"
                required
              />
            </div>

            <div>
             <Label htmlFor="phone" className="!text-gray-900 font-semibold">
                Your Phone
             </Label>

              <TextInput
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={getValue}
                placeholder="Enter Your Phone"
                required
              />
            </div>

            <div>
             <Label htmlFor="message" className="!text-gray-900 font-semibold">
                 Your Message
             </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={getValue}
                placeholder="Message..."
                rows={4}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={saving}
            >
              {saving ? 'Please wait...' : editId ? 'Update' : 'Save'}
            </Button>

            {editId && (
              <Button
                type="button"
                color="gray"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel Edit
              </Button>
            )}

          </form>
        </div>


        {/* Enquiry List */}

        <div className="min-w-0">

          <h2 className="text-[22px] font-bold mb-4">
            Enquiry List
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full text-sm text-left text-gray-700">

              <thead className="bg-gray-300 text-xs uppercase">

                <tr>
                  <th className="px-4 py-3">Sr No</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Delete</th>
                  <th className="px-4 py-3">Edit</th>
                </tr>

              </thead>

              <tbody>

                {enquiryList.length > 0 ? (

                  enquiryList.map((item, index) => (

                    <tr
                      key={item._id}
                      className="bg-gray-100 border-b border-gray-300 hover:bg-gray-200"
                    >

                      <td className="px-4 py-4">
                        {index + 1}
                      </td>

                      <td className="px-4 py-4">
                        {item.name}
                      </td>

                      <td className="px-4 py-4">
                        {item.email}
                      </td>

                      <td className="px-4 py-4">
                        {item.phone}
                      </td>

                      <td className="px-4 py-4">
                        {item.message}
                      </td>

                      <td className="px-4 py-4">

                        <button
                          disabled={saving}
                          onClick={() => deleteEnquiry(item._id)}
                          className="text-red-600 font-medium hover:underline cursor-pointer"
                        >
                          Delete
                        </button>

                      </td>

                      <td className="px-4 py-4">

                        <button
                          disabled={saving}
                          onClick={() => editEnquiry(item)}
                          className="text-blue-600 font-medium hover:underline cursor-pointer"
                        >
                          Edit
                        </button>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td
                      colSpan={7}
                      className="text-center py-5 bg-gray-100"
                    >
                      No Enquiry Found
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  )
}

export default Enquiry