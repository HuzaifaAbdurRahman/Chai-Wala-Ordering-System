// ============================================
// CHAI WALA - JavaScript Application Logic
// ============================================

// Save Order to LocalStorage
function saveOrder(order) {
    let list = JSON.parse(localStorage.getItem("chai-orders")) || [];
    order.id = Date.now();
    order.status = "Pending";
    list.push(order);
    localStorage.setItem("chai-orders", JSON.stringify(list));
    console.log("Order saved:", order);
}

// Load Orders from LocalStorage
function loadOrders() {
    let list = JSON.parse(localStorage.getItem("chai-orders")) || [];
    let table = document.getElementById("orderTableBody");
    
    if (!table) return; // Exit if table doesn't exist
    
    table.innerHTML = "";
    
    if (list.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-muted py-4">
                    No orders yet. <a href="menu.html">Place your first order!</a>
                </td>
            </tr>`;
        return;
    }
    
    list.forEach(o => {
        const statusBadge = o.status === 'Pending' 
            ? '<span class="badge bg-warning text-dark">Pending</span>' 
            : '<span class="badge bg-success">Done</span>';
        
        const actionBtn = o.status === 'Pending'
            ? `<button class="btn btn-sm btn-success" onclick="markDone(${o.id})">Mark Done</button>`
            : `<button class="btn btn-sm btn-success" disabled>Completed</button>`;
        
        table.innerHTML += `
            <tr>
                <td>${o.id}</td>
                <td>${o.customer}</td>
                <td>${o.phone}</td>
                <td>${o.tea}</td>
                <td>${o.qty}</td>
                <td>${o.note || '-'}</td>
                <td>${statusBadge}</td>
                <td>
                    ${actionBtn}
                    <button class="btn btn-sm btn-danger ms-1" onclick="deleteOrder(${o.id})">Delete</button>
                </td>
            </tr>`;
    });
}

// Mark Order as Done
function markDone(id) {
    let list = JSON.parse(localStorage.getItem("chai-orders")) || [];
    let index = list.findIndex(o => o.id === id);
    
    if (index !== -1) {
        list[index].status = "Done";
        localStorage.setItem("chai-orders", JSON.stringify(list));
        console.log(`Order ${id} marked as done`);
        
        // Show success notification
        showNotification("Order marked as completed!", "success");
        
        // Reload orders
        loadOrders();
    }
}

// Delete Order (Bonus Feature)
function deleteOrder(id) {
    if (confirm('Are you sure you want to delete this order?')) {
        let list = JSON.parse(localStorage.getItem("chai-orders")) || [];
        list = list.filter(o => o.id !== id);
        localStorage.setItem("chai-orders", JSON.stringify(list));
        
        console.log(`Order ${id} deleted`);
        showNotification("Order deleted successfully!", "danger");
        
        // Reload orders
        loadOrders();
    }
}

// Filter Orders (Bonus Feature)
function filterOrders(status) {
    let list = JSON.parse(localStorage.getItem("chai-orders")) || [];
    let table = document.getElementById("orderTableBody");
    
    if (!table) return;
    
    // Filter based on status
    if (status !== 'All') {
        list = list.filter(o => o.status === status);
    }
    
    table.innerHTML = "";
    
    if (list.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-muted py-4">
                    No ${status.toLowerCase()} orders found.
                </td>
            </tr>`;
        return;
    }
    
    list.forEach(o => {
        const statusBadge = o.status === 'Pending' 
            ? '<span class="badge bg-warning text-dark">Pending</span>' 
            : '<span class="badge bg-success">Done</span>';
        
        const actionBtn = o.status === 'Pending'
            ? `<button class="btn btn-sm btn-success" onclick="markDone(${o.id})">Mark Done</button>`
            : `<button class="btn btn-sm btn-success" disabled>Completed</button>`;
        
        table.innerHTML += `
            <tr>
                <td>${o.id}</td>
                <td>${o.customer}</td>
                <td>${o.phone}</td>
                <td>${o.tea}</td>
                <td>${o.qty}</td>
                <td>${o.note || '-'}</td>
                <td>${statusBadge}</td>
                <td>
                    ${actionBtn}
                    <button class="btn btn-sm btn-danger ms-1" onclick="deleteOrder(${o.id})">Delete</button>
                </td>
            </tr>`;
    });
}

// Show Notification (Bonus Feature)
function showNotification(message, type = 'success') {
    // Create toast element dynamically
    const toastHTML = `
        <div class="toast align-items-center text-white bg-${type} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;
    
    // Add to toast container
    const container = document.createElement('div');
    container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    container.innerHTML = toastHTML;
    document.body.appendChild(container);
    
    // Show toast
    const toastElement = container.querySelector('.toast');
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    
    // Remove after hidden
    toastElement.addEventListener('hidden.bs.toast', () => {
        container.remove();
    });
}

// Get Order Statistics (Bonus Feature)
function getOrderStats() {
    let list = JSON.parse(localStorage.getItem("chai-orders")) || [];
    
    return {
        total: list.length,
        pending: list.filter(o => o.status === 'Pending').length,
        completed: list.filter(o => o.status === 'Done').length
    };
}

// Clear All Orders (For testing purposes)
function clearAllOrders() {
    if (confirm('Are you sure you want to clear all orders? This cannot be undone!')) {
        localStorage.removeItem("chai-orders");
        console.log("All orders cleared");
        showNotification("All orders have been cleared!", "warning");
        
        if (document.getElementById("orderTableBody")) {
            loadOrders();
        }
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Chai Wala App Initialized');
    
    // Load orders if on admin page
    if (document.getElementById("orderTableBody")) {
        loadOrders();
    }
    
    // Display stats in console for debugging
    const stats = getOrderStats();
    console.log('Order Statistics:', stats);
});

// Export functions for use in HTML pages
if (typeof window !== 'undefined') {
    window.saveOrder = saveOrder;
    window.loadOrders = loadOrders;
    window.markDone = markDone;
    window.deleteOrder = deleteOrder;
    window.filterOrders = filterOrders;
    window.showNotification = showNotification;
    window.getOrderStats = getOrderStats;
    window.clearAllOrders = clearAllOrders;
}
