
const API_PRODUCTOS = "http://localhost:8080/api/productos";
const API_CLIENTES = "http://localhost:8080/api/clientes";
const API_PROVEEDORES = "http://localhost:8080/api/proveedores";
const API_PEDIDOS = "http://localhost:8080/api/pedidos";

/* ================= PRODUCTOS ================= */

async function cargarProductos() {
    const response = await fetch(API_PRODUCTOS);
    const productos = await response.json();

    const tbody = document.querySelector("#tabla-productos tbody");
    tbody.innerHTML = "";

    productos.forEach(p => {
        tbody.innerHTML += `
        <tr>
            <td>${p.id}</td>
            <td>${p.nombre}</td>
            <td>${p.categoria}</td>
            <td>${p.descripcion}</td>
            <td>${p.precio}</td>
            <td>${p.stock}</td>
        </tr>`;
    });
}

async function crearProducto() {
    const producto = {
        nombre: document.getElementById("nombreProducto").value,
        categoria: document.getElementById("categoriaProducto").value,
        descripcion: document.getElementById("descripcionProducto").value,
        precio: parseFloat(document.getElementById("precioProducto").value),
        stock: parseInt(document.getElementById("stockProducto").value)
    };

    await fetch(API_PRODUCTOS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(producto)
    });

    cargarProductos();
}

async function buscarProducto() {
    const id = document.getElementById("buscarProductoId").value;

    const response = await fetch(`${API_PRODUCTOS}/${id}`);
    const data = await response.json();

    document.getElementById("resultadoProducto").textContent =
        JSON.stringify(data, null, 2);
}

async function actualizarProducto() {
    const id = document.getElementById("updProductoId").value;

    const producto = {
        nombre: document.getElementById("updNombreProducto").value,
        categoria: document.getElementById("updCategoriaProducto").value,
        descripcion: document.getElementById("updDescripcionProducto").value,
        precio: parseFloat(document.getElementById("updPrecioProducto").value),
        stock: parseInt(document.getElementById("updStockProducto").value)
    };

    await fetch(`${API_PRODUCTOS}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(producto)
    });

    cargarProductos();
}

async function eliminarProducto() {
    const id = document.getElementById("eliminarProductoId").value;

    await fetch(`${API_PRODUCTOS}/${id}`, {
        method: "DELETE"
    });

    cargarProductos();
}

/* ================= CLIENTES ================= */

async function cargarClientes() {
    const response = await fetch(API_CLIENTES);
    const clientes = await response.json();

    const tbody = document.querySelector("#tabla-clientes tbody");
    tbody.innerHTML = "";

    clientes.forEach(c => {
        tbody.innerHTML += `
        <tr>
            <td>${c.id}</td>
            <td>${c.nombre}</td>
            <td>${c.telefono}</td>
            <td>${c.correo}</td>
        </tr>`;
    });
}

async function crearCliente() {
    const cliente = {
        nombre: document.getElementById("nombreCliente").value,
        telefono: document.getElementById("telefonoCliente").value,
        correo: document.getElementById("correoCliente").value
    };

    await fetch(API_CLIENTES, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cliente)
    });

    cargarClientes();
}

async function buscarCliente() {
    const id = document.getElementById("buscarClienteId").value;

    const response = await fetch(`${API_CLIENTES}/${id}`);
    const data = await response.json();

    document.getElementById("resultadoCliente").textContent =
        JSON.stringify(data, null, 2);
}

async function actualizarCliente() {
    const id = document.getElementById("updClienteId").value;

    const cliente = {
        nombre: document.getElementById("updNombreCliente").value,
        telefono: document.getElementById("updTelefonoCliente").value,
        correo: document.getElementById("updCorreoCliente").value
    };

    await fetch(`${API_CLIENTES}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cliente)
    });

    cargarClientes();
}

async function eliminarCliente() {
    const id = document.getElementById("eliminarClienteId").value;

    await fetch(`${API_CLIENTES}/${id}`, {
        method: "DELETE"
    });

    cargarClientes();
}

/* ================= PROVEEDORES ================= */

async function cargarProveedores() {
    const response = await fetch(API_PROVEEDORES);
    const proveedores = await response.json();

    const tbody = document.querySelector("#tabla-proveedores tbody");
    tbody.innerHTML = "";

    proveedores.forEach(p => {
        tbody.innerHTML += `
        <tr>
            <td>${p.id}</td>
            <td>${p.nombre}</td>
            <td>${p.empresa}</td>
            <td>${p.telefono}</td>
        </tr>`;
    });
}

async function crearProveedor() {
    const proveedor = {
        nombre: document.getElementById("nombreProveedor").value,
        empresa: document.getElementById("empresaProveedor").value,
        telefono: document.getElementById("telefonoProveedor").value
    };

    await fetch(API_PROVEEDORES, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(proveedor)
    });

    cargarProveedores();
}

async function buscarProveedor() {
    const id = document.getElementById("buscarProveedorId").value;

    const response = await fetch(`${API_PROVEEDORES}/${id}`);
    const data = await response.json();

    document.getElementById("resultadoProveedor").textContent =
        JSON.stringify(data, null, 2);
}

async function actualizarProveedor() {
    const id = document.getElementById("updProveedorId").value;

    const proveedor = {
        nombre: document.getElementById("updNombreProveedor").value,
        empresa: document.getElementById("updEmpresaProveedor").value,
        telefono: document.getElementById("updTelefonoProveedor").value
    };

    await fetch(`${API_PROVEEDORES}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(proveedor)
    });

    cargarProveedores();
}

async function eliminarProveedor() {
    const id = document.getElementById("eliminarProveedorId").value;

    await fetch(`${API_PROVEEDORES}/${id}`, {
        method: "DELETE"
    });

    cargarProveedores();
}

/* ================= PEDIDOS ================= */

async function cargarPedidos() {
    const response = await fetch(API_PEDIDOS);
    const pedidos = await response.json();

    const tbody = document.querySelector("#tabla-pedidos tbody");
    tbody.innerHTML = "";

    pedidos.forEach(p => {
        tbody.innerHTML += `
        <tr>
            <td>${p.id}</td>
            <td>${p.fecha}</td>
            <td>${p.total}</td>
        </tr>`;
    });
}

async function crearPedido() {
    const pedido = {
        fecha: document.getElementById("fechaPedido").value,
        total: parseFloat(document.getElementById("totalPedido").value)
    };

    await fetch(API_PEDIDOS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pedido)
    });

    cargarPedidos();
}

async function buscarPedido() {
    const id = document.getElementById("buscarPedidoId").value;

    const response = await fetch(`${API_PEDIDOS}/${id}`);
    const data = await response.json();

    document.getElementById("resultadoPedido").textContent =
        JSON.stringify(data, null, 2);
}

async function actualizarPedido() {
    const id = document.getElementById("updPedidoId").value;

    const pedido = {
        fecha: document.getElementById("updFechaPedido").value,
        total: parseFloat(document.getElementById("updTotalPedido").value)
    };

    await fetch(`${API_PEDIDOS}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pedido)
    });

    cargarPedidos();
}

async function eliminarPedido() {
    const id = document.getElementById("eliminarPedidoId").value;

    await fetch(`${API_PEDIDOS}/${id}`, {
        method: "DELETE"
    });

    cargarPedidos();
}

window.onload = () => {
    cargarProductos();
    cargarClientes();
    cargarProveedores();
    cargarPedidos();
};

