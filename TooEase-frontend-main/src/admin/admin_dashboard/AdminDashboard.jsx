import React, { useState, useEffect } from 'react';
import {
  createProductApi,
  deleteProduct,
  getAllProducts,
  getOrdersApi,
  updateOrderStatusApi,
} from '../../apis/Api';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    getAllProducts()
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.error(err));

    getOrdersApi()
      .then((res) => setOrders(res.data.orders))
      .catch((err) => console.error(err));
  }, []);

  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productImage, setProductImage] = useState('');
  const [previewImage, setPreviewImage] = useState('');

  const handleImage = (e) => {
    const file = e.target.files[0];
    setProductImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const resetForm = () => {
    setProductName('');
    setProductPrice('');
    setProductCategory('');
    setProductDescription('');
    setProductImage('');
    setPreviewImage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('productName', productName);
    formData.append('productPrice', productPrice);
    formData.append('productCategory', productCategory);
    formData.append('productDescription', productDescription);
    formData.append('productImage', productImage);

    createProductApi(formData)
      .then((res) => {
        if (res.status === 201) {
          toast.success(res.data.message);
          resetForm();
          window.location.reload();
        }
      })
      .catch((error) => {
        const msg = error.response?.data?.message || "Something went wrong!";
        toast.error(msg);
      });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      deleteProduct(id)
        .then((res) => {
          if (res.status === 201) {
            toast.success(res.data.message);
            window.location.reload();
          }
        })
        .catch((error) => toast.error(error.response?.data?.message || "Error deleting"));
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await updateOrderStatusApi(orderId, { status: newStatus });
      if (response.status === 200) {
        toast.success("Order status updated successfully");
        const updatedOrders = await getOrdersApi();
        setOrders(updatedOrders.data.orders);
      }
    } catch {
      toast.error("An error occurred while updating the order status");
    }
  };

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Sales',
        data: [65, 59, 80, 81, 56, 55],
        fill: false,
        backgroundColor: 'rgb(75, 192, 192)',
        borderColor: 'rgba(75, 192, 192, 0.2)',
      },
    ],
  };

  return (
    <>
      <div className="container-fluid p-4" style={{ backgroundColor: '#e9f5ff' }}>
        <div className="row mb-4">
          <div className="col">
            <h3 className="text-2xl font-bold">Admin Dashboard</h3>
          </div>
          <div className="">
            <button className="" data-bs-toggle="modal" data-bs-target="#addProductModal">
              Add Products
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card text-white bg-primary mb-3">
              <div className="card-header">Total Products</div>
              <div className="card-body"><h5 className="card-title">{products.length}</h5></div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-white bg-success mb-3">
              <div className="card-header">Sales</div>
              <div className="card-body"><h5 className="card-title">RS.12345</h5></div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-white bg-warning mb-3">
              <div className="card-header">Pending Orders</div>
              <div className="card-body"><h5 className="card-title">5</h5></div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-white bg-danger mb-3">
              <div className="card-header">Low Stock</div>
              <div className="card-body"><h5 className="card-title">2</h5></div>
            </div>
          </div>
        </div>

        {/* Product Table */}
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5>Product List</h5>
          </div>
          <div className="card-body">
            <table className="table table-hover mt-4">
              <thead className="table-dark">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <img src={`https://localhost:5000/products/${p.productImage}`} width="40" height="40" alt={p.productName} className="rounded" />
                    </td>
                    <td>{p.productName}</td>
                    <td>{p.productPrice}</td>
                    <td>{p.productCategory}</td>
                    <td>{p.productDescription}</td>
                    <td>
                      <Link to={`/admin/update/${p._id}`} className="btn btn-primary btn-sm">Edit</Link>
                      <button onClick={() => handleDelete(p._id)} className="btn btn-danger btn-sm ms-2">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sales Chart */}
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5>Sales Overview</h5>
          </div>
          <div className="card-body">
            <Line data={chartData} />
          </div>
        </div>

        {/* Orders Table */}
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5>Order List</h5>
          </div>
          <div className="card-body">
            <table className="table table-hover mt-4">
              <thead className="table-dark">
                <tr>
                  <th>Order ID</th>
                  <th>Payment Type</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>{order._id}</td>
                    <td>{order.paymentType}</td>
                    <td>{order.carts.length}</td>
                    <td>{order.status}</td>
                    <td>
                      <button
                        className="btn btn-info btn-sm"
                        data-bs-toggle="modal"
                        data-bs-target="#orderStatusModal"
                        onClick={() => setSelectedOrder(order)}
                      >
                        Change Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Create Product Modal */}
        <div className="modal fade" id="addProductModal" tabIndex="-1" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">Create a New Product</h5>
                  <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                  <input value={productName} onChange={(e) => setProductName(e.target.value)} type="text" className="form-control mb-3" placeholder="Product Name" />
                  <input value={productPrice} onChange={(e) => setProductPrice(e.target.value)} type="number" className="form-control mb-3" placeholder="Product Price" />
                  <select value={productCategory} onChange={(e) => setProductCategory(e.target.value)} className="form-control mb-3">
                    <option value="">--Select Category--</option>
                    <option value="tv">TV</option>
                    <option value="Small Appliances">Small Appliances</option>
                    <option value="Big Appliances">Big Appliances</option>
                    <option value="Solar">Solar</option>
                    <option value="Kitchen Appliances">Kitchen Appliances</option>
                    <option value="Air conditioner">Air Conditioner</option>
                  </select>
                  <input value={productDescription} onChange={(e) => setProductDescription(e.target.value)} type="text" className="form-control mb-3" placeholder="Product Description" />
                  <input onChange={handleImage} type="file" className="form-control mb-3" />
                  {previewImage && <img src={previewImage} alt="Preview" style={{ maxWidth: '200px' }} className="mb-3" />}
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                  <button type="submit" className="btn btn-primary">Save changes</button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Order Status Modal */}
        <div className="modal fade" id="orderStatusModal" tabIndex="-1" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              {selectedOrder && (
                <>
                  <div className="modal-header">
                    <h5 className="modal-title">Update Order Status</h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                  </div>
                  <div className="modal-body">
                    <p><strong>Order ID:</strong> {selectedOrder._id}</p>
                    <p><strong>Customer:</strong> {selectedOrder.userId?.firstName}</p>
                    <p><strong>Payment:</strong> {selectedOrder.paymentType}</p>
                    <p><strong>Status:</strong> {selectedOrder.status}</p>
                    <select
                      className="form-control"
                      defaultValue={selectedOrder.status}
                      onChange={(e) => handleUpdateOrderStatus(selectedOrder._id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                     
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
