import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEmployee } from "../context/EmployeeContext";
import { LogOut, Menu, X } from "lucide-react";
import { useCustomer } from "../context/CustomerContext";
import { usePayment } from "../context/PaymentContext";
import { useOrder } from "../context/OrderContext";
import { useOrderType } from "../context/OrderTypeContex";
import { useRestaurant } from "../context/RestaurantContext";
import {
    Users,
    Utensils,
    ClipboardList,
    UserRound,
    CreditCard,
    ChevronDown,
    History,
    KeyRound,
} from "lucide-react";

// Header, main layout and sidebar
const AdminPanel = () => {
    const navigate = useNavigate();
    const [activeSection, setActiveSection] = useState("employees");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showCompletedOrders, setShowCompletedOrders] = useState(false);
    const [showOrderDetails, setShowOrderDetails] = useState(null);

    const renderSection = () => {
        if (activeSection === "employees") {
            return (
                <EmployeeSection />
            );
        }

        if (activeSection === "restaurant") {
            return (
                <RestaurantSection />
            );
        }

        if (activeSection === "orders") {
            return (
                <OrderSection
                    showCompletedOrders={showCompletedOrders}
                    setShowCompletedOrders={setShowCompletedOrders}
                    showOrderDetails={showOrderDetails}
                    setShowOrderDetails={setShowOrderDetails}
                />
            );
        }

        if (activeSection === "customers") {
            return <CustomerSection />;
        }

        if (activeSection === "payments") {
            return <PaymentSection />;
        }

        if (activeSection === "staffAccounts") {
            return <StaffAccountsSection />;
        }

        if (activeSection === "history") {
            return <OrderHistorySection />;
        }
    };

    const handleLogout = async () => {
        try {
            await fetch("http://localhost:5002/logout", {
                method: "POST",
                credentials: "include"
            });

            navigate("/login");

        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-[#fffdf8] text-[#073f70]">


            <header className="fixed left-0 right-0 top-0 z-50 flex h-20 items-center justify-center border-b border-[#073f7015] bg-[#fffdf8]">

                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="absolute left-5 flex items-center justify-center rounded-lg p-2 text-[#073f70] hover:bg-[#073f7010] md:hidden"
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>

                <img
                    src="https://i.postimg.cc/Kj3zVJ4Y/Salt-logo1.png"
                    alt="SALT"
                    className="h-36 w-auto object-contain"
                />

            </header>


            <div className="flex min-h-[calc(100vh-5rem)]">
                {isMobileMenuOpen && (
                    <div
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="fixed inset-0 top-20 z-30 bg-black/40 md:hidden"
                    />
                )}

                <aside className={`fixed bottom-0 left-0 top-20 z-40 flex w-64 shrink-0 flex-col overflow-y-auto border-r border-[#073f7015] bg-[#f8f6ef] px-5 py-8 transition-transform duration-300 md:translate-x-0 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                    }`}>
                    <div className="mb-8">
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#073f7070]">
                            Admin Panel
                        </p>

                        <h2 className=" text-xl font-semibold text-[#073f70]">
                            Management
                        </h2>
                    </div>


                    <nav className="space-y-2">

                        <SidebarButton
                            icon={<Users size={19} />}
                            label="Employees"
                            active={activeSection === "employees"}
                            onClick={() => {
                                setActiveSection("employees");
                                setIsMobileMenuOpen(false);
                            }}
                        />

                        <SidebarButton
                            icon={<KeyRound size={19} />}
                            label="Staff Accounts"
                            active={activeSection === "staffAccounts"}
                            onClick={() => {
                                setActiveSection("staffAccounts");
                                setIsMobileMenuOpen(false);
                            }}
                        />

                        <SidebarButton
                            icon={<Utensils size={19} />}
                            label="Restaurant"
                            active={activeSection === "restaurant"}
                            onClick={() => {
                                setActiveSection("restaurant");
                                setIsMobileMenuOpen(false);
                            }}
                        />

                        <SidebarButton
                            icon={<ClipboardList size={19} />}
                            label="Orders"
                            active={activeSection === "orders"}
                            onClick={() => {
                                setActiveSection("orders");
                                setIsMobileMenuOpen(false);
                            }}
                        />

                        <SidebarButton
                            icon={<UserRound size={19} />}
                            label="Customers"
                            active={activeSection === "customers"}
                            onClick={() => {
                                setActiveSection("customers");
                                setIsMobileMenuOpen(false);
                            }}
                        />

                        <SidebarButton
                            icon={<CreditCard size={19} />}
                            label="Payments"
                            active={activeSection === "payments"}
                            onClick={() => {
                                setActiveSection("payments");
                                setIsMobileMenuOpen(false);
                            }}
                        />

                        <SidebarButton
                            icon={<History size={19} />}
                            label="Order History"
                            active={activeSection === "history"}
                            onClick={() => {
                                setActiveSection("history");
                                setIsMobileMenuOpen(false);
                            }}
                        />


                    </nav>

                    <button
                        onClick={handleLogout}
                        className="mt-auto group flex items-center w-full gap-3
               px-4 py-3.5 rounded-xl
               text-gray-500 font-medium text-sm
               hover:bg-red-50 hover:text-red-600
               transition-all duration-200"
                    >
                        <LogOut
                            size={20}
                            className="text-gray-400 group-hover:text-red-600
                   transition-colors duration-200"
                        />
                        <span>Log out</span>
                    </button>


                </aside>


                <main className="mt-20 min-h-screen w-full px-4 py-6 sm:px-6 md:ml-64 md:w-[calc(100%-16rem)] md:px-10 lg:px-14">

                    <div className="w-full">
                        {renderSection()}
                    </div>

                </main>

            </div>

        </div>
    );
};

//Sidebar Button  
const SidebarButton = ({ icon, label, active, onClick }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition ${active
                ? "bg-[#074d86] text-[#fffdf8] shadow-sm"
                : "text-[#074d86] hover:bg-[#073f700d]"
                }`}
        >
            {icon}
            <span>{label}</span>
        </button>
    );
};

// Employee Section                
const EmployeeSection = () => {
    const {
        employees, roles, loadingEmployees, loadingRoles, error,
        getEmployees, getRoles, addEmployee, editEmployee, deleteEmployee,
        addRole, editRole, deleteRole,
    } = useEmployee();

    // Form data includes manually entered IDs because the database does not generate them.
    const emptyEmployee = {
        id: "", first_name: "", last_name: "", phone_number: "",
        email: "", date_of_birth: "", location: "", role_id: "",
    };
    const [employeeForm, setEmployeeForm] = useState(emptyEmployee);
    const [roleForm, setRoleForm] = useState({ id: "", name: "" });
    const [editingEmployeeId, setEditingEmployeeId] = useState(null);
    const [employeeDraft, setEmployeeDraft] = useState({});
    const [editingRoleId, setEditingRoleId] = useState(null);
    const [roleDraft, setRoleDraft] = useState("");
    const [notice, setNotice] = useState(null);
    const [busy, setBusy] = useState(false);

    // Clear temporary messages after a few seconds.
    useEffect(() => {
        if (!notice) return;
        const timeout = setTimeout(() => setNotice(null), 4500);
        return () => clearTimeout(timeout);
    }, [notice]);

    const reportError = (err, fallback) => {
        setNotice({ type: "error", text: err?.message || fallback });
    };
    const setEmployeeField = (key, value) => {
        setEmployeeForm((prev) => ({ ...prev, [key]: value }));
    };
    const formatDate = (date) => date ? String(date).slice(0, 10) : "";
    const employeePayload = (data, includeId = false) => ({
        ...(includeId ? { id: Number(data.id) } : {}),
        first_name: data.first_name.trim(),
        last_name: data.last_name.trim(),
        phone_number: data.phone_number.trim(),
        email: data.email.trim(),
        date_of_birth: data.date_of_birth,
        location: data.location.trim(),
        role_id: Number(data.role_id),
    });

    // Add employees and roles through EmployeeContext.
    const handleAddEmployee = async (event) => {
        event.preventDefault();
        setBusy(true);
        try {
            await addEmployee(employeePayload(employeeForm, true));
            await getEmployees(); // GET joins the employee with its readable role name.
            setEmployeeForm(emptyEmployee);
            setNotice({ type: "success", text: "Employee added successfully." });
        } catch (err) {
            reportError(err, "Failed to add employee.");
        } finally { setBusy(false); }
    };
    const handleAddRole = async (event) => {
        event.preventDefault();
        setBusy(true);
        try {
            await addRole({ id: Number(roleForm.id), name: roleForm.name.trim() });
            setRoleForm({ id: "", name: "" });
            setNotice({ type: "success", text: "Role added successfully." });
        } catch (err) {
            reportError(err, "Failed to add role.");
        } finally { setBusy(false); }
    };

    // Edit existing employees and roles without changing their IDs.
    const startEmployeeEdit = (employee) => {
        setEditingEmployeeId(employee.id);
        setEmployeeDraft({
            ...employee,
            date_of_birth: formatDate(employee.date_of_birth),
            role_id: String(employee.role_id ?? roles.find((r) => r.name === employee.role)?.id ?? ""),
            phone_number: employee.phone_number ?? "",
            email: employee.email ?? "",
        });
    };
    const saveEmployee = async (id) => {
        setBusy(true);
        try {
            await editEmployee(id, employeePayload(employeeDraft));
            await getEmployees();
            setEditingEmployeeId(null);
            setNotice({ type: "success", text: "Employee updated successfully." });
        } catch (err) {
            reportError(err, "Failed to edit employee.");
        } finally { setBusy(false); }
    };
    const saveRole = async (id) => {
        if (!roleDraft.trim()) {
            setNotice({ type: "error", text: "Role name is required." });
            return;
        }
        setBusy(true);
        try {
            await editRole(id, { name: roleDraft.trim() });
            await getEmployees(); // Refresh employee role names after renaming a role.
            setEditingRoleId(null);
            setNotice({ type: "success", text: "Role updated successfully." });
        } catch (err) {
            reportError(err, "Failed to edit role.");
        } finally { setBusy(false); }
    };

    // Failed deletes leave the row in place and display a temporary error.
    const handleDeleteEmployee = async (id) => {
        if (!window.confirm(`Delete employee #${id}?`)) return;
        setBusy(true);
        try {
            await deleteEmployee(id);
            setNotice({ type: "success", text: "Employee deleted successfully." });
        } catch (err) {
            reportError(err, "Could not delete employee. They may be referenced by other records.");
        } finally { setBusy(false); }
    };
    const handleDeleteRole = async (id) => {
        if (!window.confirm(`Delete role #${id}?`)) return;
        setBusy(true);
        try {
            await deleteRole(id);
            setNotice({ type: "success", text: "Role deleted successfully." });
        } catch (err) {
            reportError(err, "Could not delete role. Employees may still be assigned to it.");
        } finally { setBusy(false); }
    };

    const inputClass = "w-full rounded-lg border border-[#073f7020] bg-[#fffdf8] px-4 py-2.5 text-sm text-[#073f70] outline-none transition placeholder:text-[#073f7060] focus:border-[#074d86] focus:ring-1 focus:ring-[#074d86]";
    const tableInputClass = "w-full min-w-24 rounded-lg border border-[#073f7020] bg-[#fffdf8] px-2 py-2 text-sm text-[#073f70] outline-none focus:border-[#074d86]";
    const labelClass = "mb-2 block text-sm font-medium text-[#073f70]";
    const actionClass = "rounded-lg border border-[#073f7020] px-3 py-1.5 text-xs font-medium text-[#074d86] transition hover:bg-[#073f700d] disabled:opacity-50";
    const thClass = "border-b border-[#073f7015] px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#073f7080]";
    const tdClass = "border-b border-[#073f7010] px-4 py-3 text-sm text-[#073f70]";

    return (
        <section>
            <SectionHeader title="Employee Management" description="Manage restaurant employees and their roles." />

            {notice && (
                <div role="alert" className={`mt-6 rounded-lg border px-4 py-3 text-sm ${notice.type === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-green-200 bg-green-50 text-green-800"}`}>
                    {notice.text}
                </div>
            )}
            {error && !notice && <div role="alert" className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-[#073f70]">Employees</h3>
                        <p className="mt-1 text-sm text-[#073f7070]">Employee information will appear here.</p>
                    </div>
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#073f7015]">
                    <table className="w-full min-w-[1100px] border-collapse">
                        <thead><tr className="bg-[#f8f6ef]">
                            {["ID", "First Name", "Last Name", "Phone Number", "Email", "Date of Birth", "Location", "Role", "Actions"].map((column) => <th key={column} className={thClass}>{column}</th>)}
                        </tr></thead>
                        <tbody>
                            {loadingEmployees ? <tr><td colSpan={9} className="px-4 py-12 text-center text-sm text-[#073f7060]">Loading employees...</td></tr>
                                : employees.length === 0 ? <tr><td colSpan={9} className="px-4 py-12 text-center text-sm text-[#073f7060]">No employees found.</td></tr>
                                    : employees.map((employee) => {
                                        const editing = editingEmployeeId === employee.id;
                                        const field = (name, type = "text") => editing
                                            ? <input aria-label={name} type={type} value={employeeDraft[name] ?? ""} onChange={(e) => setEmployeeDraft((prev) => ({ ...prev, [name]: e.target.value }))} className={tableInputClass} />
                                            : (name === "date_of_birth" ? formatDate(employee[name]) : (employee[name] ?? "—"));
                                        return <tr key={employee.id}>
                                            <td className={tdClass}>{employee.id}</td>
                                            <td className={tdClass}>{field("first_name")}</td>
                                            <td className={tdClass}>{field("last_name")}</td>
                                            <td className={tdClass}>{field("phone_number", "tel")}</td>
                                            <td className={tdClass}>{field("email", "email")}</td>
                                            <td className={tdClass}>{field("date_of_birth", "date")}</td>
                                            <td className={tdClass}>{field("location")}</td>
                                            <td className={tdClass}>{editing ? <select aria-label="Role" value={employeeDraft.role_id ?? ""} onChange={(e) => setEmployeeDraft((prev) => ({ ...prev, role_id: e.target.value }))} className={tableInputClass}>
                                                <option value="" disabled>Select a role</option>
                                                {roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
                                            </select> : employee.role}</td>
                                            <td className={tdClass}><div className="flex gap-2">
                                                {editing ? <><button type="button" disabled={busy} className={actionClass} onClick={() => saveEmployee(employee.id)}>Save</button><button type="button" disabled={busy} className={actionClass} onClick={() => setEditingEmployeeId(null)}>Cancel</button></>
                                                    : <><button type="button" disabled={busy} className={actionClass} onClick={() => startEmployeeEdit(employee)}>Edit</button><button type="button" disabled={busy} className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-50" onClick={() => handleDeleteEmployee(employee.id)}>Delete</button></>}
                                            </div></td>
                                        </tr>;
                                    })}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#073f70]">Add New Employee</h3>
                <p className="mt-1 text-sm text-[#073f7070]">Add a new employee to the restaurant.</p>
                <form className="mt-6" onSubmit={handleAddEmployee}>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {[
                            ["id", "ID", "number", "Enter employee ID"],
                            ["first_name", "First Name", "text", "Enter first name"],
                            ["last_name", "Last Name", "text", "Enter last name"],
                            ["phone_number", "Phone Number", "tel", "Enter phone number"],
                            ["email", "Email", "email", "Enter email address"],
                            ["date_of_birth", "Date of Birth", "date", ""],
                            ["location", "Location", "text", "Enter location"],
                        ].map(([key, label, type, placeholder]) => <div key={key}>
                            <label htmlFor={`employee-${key}`} className={labelClass}>{label}</label>
                            <input id={`employee-${key}`} required type={type} min={type === "number" ? "1" : undefined} value={employeeForm[key]} onChange={(e) => setEmployeeField(key, e.target.value)} placeholder={placeholder} className={inputClass} />
                        </div>)}
                        <div>
                            <label htmlFor="employee-role" className={labelClass}>Role</label>
                            <div className="relative">
                                <select id="employee-role" required className="w-full appearance-none rounded-lg border border-[#073f7020] bg-[#fffdf8] px-4 py-2.5 pr-12 text-sm text-[#073f70] outline-none transition focus:border-[#074d86] focus:ring-1 focus:ring-[#074d86]" value={employeeForm.role_id} onChange={(e) => setEmployeeField("role_id", e.target.value)}>
                                    <option value="" disabled>Select a role</option>
                                    {roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center"><ChevronDown size={16} className="text-[#073f7080]" /></div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end"><button disabled={busy} type="submit" className="rounded-lg bg-[#074d86] px-5 py-2.5 text-sm font-medium text-[#fffdf8] transition hover:bg-[#073f70] disabled:opacity-50">Add Employee</button></div>
                </form>
            </div>

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">
    <h3 className="text-lg font-semibold text-[#073f70]">Employee Roles</h3>
                <p className="mt-1 text-sm text-[#073f7070]">Manage the roles assigned to employees.</p>
                <div className="mt-6 overflow-x-auto rounded-lg border border-[#073f7015]">
                    <table className="w-full min-w-[500px] border-collapse">
                        <thead><tr className="bg-[#f8f6ef]">{["ID", "Role Name", "Actions"].map((column) => <th key={column} className={thClass}>{column}</th>)}</tr></thead>
                        <tbody>{loadingRoles ? <tr><td colSpan={3} className="px-4 py-12 text-center text-sm text-[#073f7060]">Loading roles...</td></tr>
                            : roles.length === 0 ? <tr><td colSpan={3} className="px-4 py-12 text-center text-sm text-[#073f7060]">No roles found.</td></tr>
                                : roles.map((role) => <tr key={role.id}>
                                    <td className={tdClass}>{role.id}</td>
                                    <td className={tdClass}>{editingRoleId === role.id ? <input aria-label="Role name" required className={tableInputClass} value={roleDraft} onChange={(e) => setRoleDraft(e.target.value)} /> : role.name}</td>
                                    <td className={tdClass}><div className="flex gap-2">
                                        {editingRoleId === role.id ? <><button type="button" disabled={busy} className={actionClass} onClick={() => saveRole(role.id)}>Save</button><button type="button" disabled={busy} className={actionClass} onClick={() => setEditingRoleId(null)}>Cancel</button></>
                                            : <><button type="button" disabled={busy} className={actionClass} onClick={() => { setEditingRoleId(role.id); setRoleDraft(role.name); }}>Edit</button><button type="button" disabled={busy} className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-50" onClick={() => handleDeleteRole(role.id)}>Delete</button></>}
                                    </div></td>
                                </tr>)}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">
    <h3 className="text-lg font-semibold text-[#073f70]">Add New Role</h3>
                <p className="mt-1 text-sm text-[#073f7070]">Add a new employee role.</p>
                <form className="mt-6" onSubmit={handleAddRole}>
                    <div className="grid max-w-xl grid-cols-1 gap-5 sm:grid-cols-2">
                        <div><label htmlFor="new-role-id" className={labelClass}>ID</label><input id="new-role-id" required min="1" type="number" placeholder="Enter role ID" value={roleForm.id} onChange={(e) => setRoleForm((prev) => ({ ...prev, id: e.target.value }))} className={inputClass} /></div>
                        <div><label htmlFor="new-role-name" className={labelClass}>Role Name</label><input id="new-role-name" required type="text" placeholder="Enter role name" value={roleForm.name} onChange={(e) => setRoleForm((prev) => ({ ...prev, name: e.target.value }))} className={inputClass} /></div>
                    </div>
                    <div className="mt-6 flex justify-end"><button disabled={busy} type="submit" className="rounded-lg bg-[#074d86] px-5 py-2.5 text-sm font-medium text-[#fffdf8] transition hover:bg-[#073f70] disabled:opacity-50">Add Role</button></div>
                </form>
            </div>
        </section>
    );
};

//Restaurant Section 
// Restaurant tables, add restaurant table, categories, add category, menu items and add menu item
const RestaurantSection = () => {
    const {
        restaurantTables,
        loadingRestaurantTables,
        addRestaurantTable,
        editRestaurantTable,
        deleteRestaurantTable,

        categories,
        loadingCategories,
        addCategory,
        editCategory,
        deleteCategory,

        menuItems,
        loadingMenuItems,
        addMenuItem,
        editMenuItem,
        deleteMenuItem,
        uploadMenuImage
    } = useRestaurant();


    // ========================================
    // RESTAURANT TABLES
    // ========================================

    const [newTable, setNewTable] = useState({
        id: "",
        name: "",
        location: "",
        capacity: "",
    });

    const [editingTableId, setEditingTableId] = useState(null);

    const [editingTable, setEditingTable] = useState({
        name: "",
        location: "",
        capacity: "",
    });


    const handleTableChange = (e) => {
        const { name, value } = e.target;

        setNewTable((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    const handleAddTable = async (e) => {
        e.preventDefault();

        try {
            await addRestaurantTable({
                id: Number(newTable.id),
                name: newTable.name,
                location: newTable.location,
                capacity: Number(newTable.capacity),
            });

            setNewTable({
                id: "",
                name: "",
                location: "",
                capacity: "",
            });
        } catch (error) {
            console.error(error);
        }
    };


    const handleEditTableClick = (table) => {
        setEditingTableId(table.id);

        setEditingTable({
            name: table.name,
            location: table.location,
            capacity: table.capacity,
        });
    };


    const handleEditingTableChange = (e) => {
        const { name, value } = e.target;

        setEditingTable((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    const handleSaveTable = async (id) => {
        try {
            await editRestaurantTable(id, {
                name: editingTable.name,
                location: editingTable.location,
                capacity: Number(editingTable.capacity),
            });

            setEditingTableId(null);
        } catch (error) {
            console.error(error);
        }
    };


    const handleDeleteTable = async (id) => {
        if (!window.confirm("Are you sure you want to delete this table?")) {
            return;
        }

        try {
            await deleteRestaurantTable(id);
        } catch (error) {
            console.error(error);
        }
    };


    // ========================================
    // CATEGORIES
    // ========================================

    const [newCategory, setNewCategory] = useState({
        id: "",
        name: "",
    });

    const [editingCategoryId, setEditingCategoryId] = useState(null);

    const [editingCategoryName, setEditingCategoryName] = useState("");


    const handleCategoryChange = (e) => {
        const { name, value } = e.target;

        setNewCategory((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    const handleAddCategory = async (e) => {
        e.preventDefault();

        try {
            await addCategory({
                id: Number(newCategory.id),
                name: newCategory.name,
            });

            setNewCategory({
                id: "",
                name: "",
            });
        } catch (error) {
            console.error(error);
        }
    };


    const handleEditCategoryClick = (category) => {
        setEditingCategoryId(category.id);
        setEditingCategoryName(category.name);
    };


    const handleSaveCategory = async (id) => {
        try {
            await editCategory(id, {
                name: editingCategoryName,
            });

            setEditingCategoryId(null);
            setEditingCategoryName("");
        } catch (error) {
            console.error(error);
        }
    };


    const handleDeleteCategory = async (id) => {
        if (!window.confirm("Are you sure you want to delete this category?")) {
            return;
        }

        try {
            await deleteCategory(id);
        } catch (error) {
            console.error(error);
        }
    };


    // ========================================
    // MENU ITEMS
    // ========================================

    const [newMenuItem, setNewMenuItem] = useState({
        id: "",
        name: "",
        ingredients: "",
        image: "",
        description: "",
        tags: "",
        price: "",
        category_id: "",
    });

    const [editingMenuItemId, setEditingMenuItemId] = useState(null);

    const [editingMenuItem, setEditingMenuItem] = useState({
        name: "",
        ingredients: "",
        image: "",
        description: "",
        tags: "",
        price: "",
        category_id: "",
    });


    const handleMenuItemChange = (e) => {
        const { name, value } = e.target;

        setNewMenuItem((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    const handleAddMenuItem = async (e) => {
        e.preventDefault();
        if (!newMenuItem.category_id) {
            alert("Please select a valid category.");
            return;
        }

        try {
            await addMenuItem({
                id: Number(newMenuItem.id),
                name: newMenuItem.name,
                ingredients: newMenuItem.ingredients,
                image: newMenuItem.image,
                description: newMenuItem.description,
                tags: newMenuItem.tags,
                price: Number(newMenuItem.price),
                category_id: Number(newMenuItem.category_id),
            });

            setNewMenuItem({
                id: "",
                name: "",
                ingredients: "",
                image: "",
                description: "",
                tags: "",
                price: "",
                category_id: "",
            });
        } catch (error) {
            console.error(error);
        }
    };


    const handleEditMenuItemClick = (item) => {
        setEditingMenuItemId(item.id);

        setEditingMenuItem({
            name: item.name,
            ingredients: item.ingredients,
            image: item.image,
            description: item.description,
            tags: item.tags,
            price: item.price,
            category_id: item.category_id,
        });
    };


    const handleEditingMenuItemChange = (e) => {
        const { name, value } = e.target;

        setEditingMenuItem((prev) => ({
            ...prev,
            [name]: value,
        }));
    };


    const handleSaveMenuItem = async (id) => {
        try {
            await editMenuItem(id, {
                name: editingMenuItem.name,
                ingredients: editingMenuItem.ingredients,
                image: editingMenuItem.image,
                description: editingMenuItem.description,
                tags: editingMenuItem.tags,
                price: Number(editingMenuItem.price),
                category_id: Number(editingMenuItem.category_id),
            });

            setEditingMenuItemId(null);
        } catch (error) {
            console.error(error);
        }
    };


    const handleDeleteMenuItem = async (id) => {
        if (!window.confirm("Are you sure you want to delete this menu item?")) {
            return;
        }

        try {
            await deleteMenuItem(id);
        } catch (error) {
            console.error(error);
        }
    };


    return (
        <section>

            <SectionHeader
                title="Restaurant Management"
                description="Manage restaurant tables, menu categories, and menu items."
            />


            {/* ========================================
                RESTAURANT TABLES
            ======================================== */}

           <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">
    <h3 className="text-lg font-semibold text-[#073f70]">
        Restaurant Tables
    </h3>

                <p className="mt-1 text-sm text-[#073f7070]">
                    Manage the tables available in the restaurant.
                </p>

                <div className="mt-6 overflow-x-auto">

                    {loadingRestaurantTables ? (
                        <p className="py-6 text-center text-sm text-[#073f7070]">
                            Loading tables...
                        </p>
                    ) : (
                        <table className="w-full">

                            <thead>
                                <tr className="border-b border-[#073f7015]">

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        ID
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Table
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Location
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Capacity
                                    </th>

                                    <th className="px-4 py-3 text-right text-sm font-semibold text-[#073f70]">
                                        Actions
                                    </th>

                                </tr>
                            </thead>

                            <tbody>

                                {restaurantTables.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="px-4 py-8 text-center text-sm text-[#073f7070]"
                                        >
                                            No restaurant tables found.
                                        </td>
                                    </tr>
                                ) : (
                                    restaurantTables.map((table) => (
                                        <tr
                                            key={table.id}
                                            className="border-b border-[#073f7010] last:border-0"
                                        >

                                            <td className="px-4 py-4 text-sm text-[#073f70]">
                                                {table.id}
                                            </td>

                                            <td className="px-4 py-4">

                                                {editingTableId === table.id ? (
                                                    <input
                                                        name="name"
                                                        value={editingTable.name}
                                                        onChange={handleEditingTableChange}
                                                        className="w-full rounded-lg border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {table.name}
                                                    </span>
                                                )}

                                            </td>

                                            <td className="px-4 py-4">

                                                {editingTableId === table.id ? (
                                                    <input
                                                        name="location"
                                                        value={editingTable.location}
                                                        onChange={handleEditingTableChange}
                                                        className="w-full rounded-lg border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {table.location}
                                                    </span>
                                                )}

                                            </td>

                                            <td className="px-4 py-4">

                                                {editingTableId === table.id ? (
                                                    <input
                                                        name="capacity"
                                                        type="number"
                                                        value={editingTable.capacity}
                                                        onChange={handleEditingTableChange}
                                                        className="w-24 rounded-lg border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {table.capacity}
                                                    </span>
                                                )}

                                            </td>

                                            <td className="px-4 py-4">

                                                <div className="flex justify-end gap-2">

                                                    {editingTableId === table.id ? (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleSaveTable(table.id)
                                                                }
                                                                className="rounded-lg border border-green-200 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50"
                                                            >
                                                                Save
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setEditingTableId(null)
                                                                }
                                                                className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleEditTableClick(table)
                                                                }
                                                                className="rounded-lg border border-[#073f7030] px-3 py-2 text-sm font-medium text-[#073f70] transition hover:bg-[#073f7010]"
                                                            >
                                                                Edit
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleDeleteTable(table.id)
                                                                }
                                                                className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                                                            >
                                                                Delete
                                                            </button>
                                                        </>
                                                    )}

                                                </div>

                                            </td>

                                        </tr>
                                    ))
                                )}

                            </tbody>

                        </table>
                    )}

                </div>

            </div>


            {/* ADD RESTAURANT TABLE */}

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">

                <h3 className="text-lg font-semibold text-[#073f70]">
                    Add Restaurant Table
                </h3>

                <p className="mt-1 text-sm text-[#073f7070]">
                    Add a new table to the restaurant.
                </p>

                <form
                    onSubmit={handleAddTable}
                    className="mt-6"
                >

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        <FormInput
                            label="ID"
                            name="id"
                            type="number"
                            placeholder="Enter table ID"
                            value={newTable.id}
                            onChange={handleTableChange}
                        />

                        <FormInput
                            label="Table"
                            name="name"
                            placeholder="Enter table number"
                            value={newTable.name}
                            onChange={handleTableChange}
                        />

                        <FormInput
                            label="Location"
                            name="location"
                            placeholder="Enter location"
                            value={newTable.location}
                            onChange={handleTableChange}
                        />

                        <FormInput
                            label="Capacity"
                            name="capacity"
                            type="number"
                            placeholder="Enter capacity"
                            value={newTable.capacity}
                            onChange={handleTableChange}
                        />

                    </div>

                    <div className="mt-6 flex justify-end">
                        <FormButton label="Add Table" />
                    </div>

                </form>

            </div>


            {/* ========================================
                MENU CATEGORIES
            ======================================== */}

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">

                <h3 className="text-lg font-semibold text-[#073f70]">
                    Menu Categories
                </h3>

                <p className="mt-1 text-sm text-[#073f7070]">
                    Manage the categories used to organize menu items.
                </p>

                <div className="mt-6 overflow-x-auto">

                    {loadingCategories ? (
                        <p className="py-6 text-center text-sm text-[#073f7070]">
                            Loading categories...
                        </p>
                    ) : (
                        <table className="w-full">

                            <thead>
                                <tr className="border-b border-[#073f7015]">

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        ID
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Category Name
                                    </th>

                                    <th className="px-4 py-3 text-right text-sm font-semibold text-[#073f70]">
                                        Actions
                                    </th>

                                </tr>
                            </thead>

                            <tbody>

                                {categories.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="3"
                                            className="px-4 py-8 text-center text-sm text-[#073f7070]"
                                        >
                                            No categories found.
                                        </td>
                                    </tr>
                                ) : (
                                    categories.map((category) => (
                                        <tr
                                            key={category.id}
                                            className="border-b border-[#073f7010] last:border-0"
                                        >

                                            <td className="px-4 py-4 text-sm text-[#073f70]">
                                                {category.id}
                                            </td>

                                            <td className="px-4 py-4">

                                                {editingCategoryId === category.id ? (
                                                    <input
                                                        value={editingCategoryName}
                                                        onChange={(e) =>
                                                            setEditingCategoryName(
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full max-w-md rounded-lg border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {category.name}
                                                    </span>
                                                )}

                                            </td>

                                            <td className="px-4 py-4">

                                                <div className="flex justify-end gap-2">

                                                    {editingCategoryId === category.id ? (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleSaveCategory(
                                                                        category.id
                                                                    )
                                                                }
                                                                className="rounded-lg border border-green-200 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50"
                                                            >
                                                                Save
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setEditingCategoryId(null);
                                                                    setEditingCategoryName("");
                                                                }}
                                                                className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleEditCategoryClick(
                                                                        category
                                                                    )
                                                                }
                                                                className="rounded-lg border border-[#073f7030] px-3 py-2 text-sm font-medium text-[#073f70] transition hover:bg-[#073f7010]"
                                                            >
                                                                Edit
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleDeleteCategory(
                                                                        category.id
                                                                    )
                                                                }
                                                                className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                                                            >
                                                                Delete
                                                            </button>
                                                        </>
                                                    )}

                                                </div>

                                            </td>

                                        </tr>
                                    ))
                                )}

                            </tbody>

                        </table>
                    )}

                </div>

            </div>


            {/* ADD CATEGORY */}

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">

                <h3 className="text-lg font-semibold text-[#073f70]">
                    Add New Category
                </h3>

                <p className="mt-1 text-sm text-[#073f7070]">
                    Add a new category for the restaurant menu.
                </p>

                <form
                    onSubmit={handleAddCategory}
                    className="mt-6"
                >

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <FormInput
                            label="ID"
                            name="id"
                            type="number"
                            placeholder="Enter category ID"
                            value={newCategory.id}
                            onChange={handleCategoryChange}
                        />

                        <FormInput
                            label="Category Name"
                            name="name"
                            placeholder="Enter category name"
                            value={newCategory.name}
                            onChange={handleCategoryChange}
                        />

                    </div>

                    <div className="mt-6 flex justify-end">
                        <FormButton label="Add Category" />
                    </div>

                </form>

            </div>


            {/* ========================================
                MENU ITEMS
            ======================================== */}

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-6 shadow-sm">

                <h3 className="text-lg font-semibold text-[#073f70]">
                    Menu Items
                </h3>

                <p className="mt-1 text-sm text-[#073f7070]">
                    Manage the dishes and drinks available on the menu.
                </p>

                <div className="mt-6 overflow-x-auto">

                    {loadingMenuItems ? (
                        <p className="py-6 text-center text-sm text-[#073f7070]">
                            Loading menu items...
                        </p>
                    ) : (
                        <table className="w-full min-w-[1400px]">

                            <thead>
                                <tr className="border-b border-[#073f7015]">

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        ID
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Name
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Ingredients
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Image
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Description
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Tags
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Price
                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#073f70]">
                                        Category
                                    </th>

                                    <th className="px-4 py-3 text-right text-sm font-semibold text-[#073f70]">
                                        Actions
                                    </th>

                                </tr>
                            </thead>

                            <tbody>

                                {menuItems.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="9"
                                            className="px-4 py-8 text-center text-sm text-[#073f7070]"
                                        >
                                            No menu items found.
                                        </td>
                                    </tr>
                                ) : (
                                    menuItems.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="border-b border-[#073f7010] last:border-0"
                                        >

                                            {/* ID */}

                                            <td className="px-4 py-4 text-sm text-[#073f70]">
                                                {item.id}
                                            </td>


                                            {/* NAME */}

                                            <td className="px-4 py-4">

                                                {editingMenuItemId === item.id ? (
                                                    <input
                                                        name="name"
                                                        value={editingMenuItem.name}
                                                        onChange={handleEditingMenuItemChange}
                                                        className="w-40 rounded-lg border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {item.name}
                                                    </span>
                                                )}

                                            </td>


                                            {/* INGREDIENTS */}

                                            <td className="px-4 py-4">

                                                {editingMenuItemId === item.id ? (
                                                    <input
                                                        name="ingredients"
                                                        value={editingMenuItem.ingredients}
                                                        onChange={handleEditingMenuItemChange}
                                                        className="w-52 rounded-lg border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <div className="max-w-[220px]">
                                                        <span
                                                            className="block truncate text-sm text-[#073f70]"
                                                            title={item.ingredients}
                                                        >
                                                            {item.ingredients}
                                                        </span>
                                                    </div>
                                                )}

                                            </td>


                                            {/* IMAGE */}

                                            <td className="px-4 py-4">

                                                {editingMenuItemId === item.id ? (
                                                    <input
                                                        name="image"
                                                        value={editingMenuItem.image}
                                                        onChange={handleEditingMenuItemChange}
                                                        className="w-52 rounded-lg border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <div className="max-w-[180px]">

                                                        {item.image ? (
                                                            <span
                                                                className="block truncate text-sm text-[#073f70]"
                                                                title={item.image}
                                                            >
                                                                {item.image}
                                                            </span>
                                                        ) : (
                                                            <span className="text-sm text-[#073f7070]">
                                                                No image
                                                            </span>
                                                        )}

                                                    </div>
                                                )}

                                            </td>


                                            {/* DESCRIPTION */}

                                            <td className="px-4 py-4">

                                                {editingMenuItemId === item.id ? (
                                                    <textarea
                                                        name="description"
                                                        value={editingMenuItem.description}
                                                        onChange={handleEditingMenuItemChange}
                                                        rows="2"
                                                        className="w-64 rounded-lg border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <div className="max-w-[250px]">
                                                        <span
                                                            className="block truncate text-sm text-[#073f70]"
                                                            title={item.description}
                                                        >
                                                            {item.description}
                                                        </span>
                                                    </div>
                                                )}

                                            </td>


                                            {/* TAGS */}

                                            <td className="px-4 py-4">

                                                {editingMenuItemId === item.id ? (
                                                    <input
                                                        name="tags"
                                                        value={editingMenuItem.tags}
                                                        onChange={handleEditingMenuItemChange}
                                                        className="w-40 rounded-lg border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {item.tags}
                                                    </span>
                                                )}

                                            </td>


                                            {/* PRICE */}

                                            <td className="px-4 py-4">

                                                {editingMenuItemId === item.id ? (
                                                    <input
                                                        name="price"
                                                        type="number"
                                                        step="0.01"
                                                        value={editingMenuItem.price}
                                                        onChange={handleEditingMenuItemChange}
                                                        className="w-24 rounded-lg border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        ${item.price}
                                                    </span>
                                                )}

                                            </td>


                                            {/* CATEGORY */}

                                            <td className="px-4 py-4">

                                                {editingMenuItemId === item.id ? (
                                                    <select
                                                        name="category_id"
                                                        value={editingMenuItem.category_id}
                                                        onChange={handleEditingMenuItemChange}
                                                        className="rounded-lg border border-[#073f7030] bg-white px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    >
                                                        {categories.map((category) => (
                                                            <option
                                                                key={category.id}
                                                                value={category.id}
                                                            >
                                                                {category.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {item.category}
                                                    </span>
                                                )}

                                            </td>


                                            {/* ACTIONS */}

                                            <td className="px-4 py-4">

                                                <div className="flex justify-end gap-2">

                                                    {editingMenuItemId === item.id ? (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleSaveMenuItem(
                                                                        item.id
                                                                    )
                                                                }
                                                                className="rounded-lg border border-green-200 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50"
                                                            >
                                                                Save
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setEditingMenuItemId(null)
                                                                }
                                                                className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleEditMenuItemClick(
                                                                        item
                                                                    )
                                                                }
                                                                className="rounded-lg border border-[#073f7030] px-3 py-2 text-sm font-medium text-[#073f70] transition hover:bg-[#073f7010]"
                                                            >
                                                                Edit
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleDeleteMenuItem(
                                                                        item.id
                                                                    )
                                                                }
                                                                className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                                                            >
                                                                Delete
                                                            </button>
                                                        </>
                                                    )}

                                                </div>

                                            </td>

                                        </tr>
                                    ))
                                )}

                            </tbody>

                        </table>
                    )}

                </div>

            </div>


            {/* ADD MENU ITEM */}

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">

                <h3 className="text-lg font-semibold text-[#073f70]">
                    Add New Menu Item
                </h3>

                <p className="mt-1 text-sm text-[#073f7070]">
                    Add a new item to the restaurant menu.
                </p>

                <form
                    onSubmit={handleAddMenuItem}
                    className="mt-6"
                >

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <FormInput
                            label="ID"
                            name="id"
                            type="number"
                            placeholder="Enter item ID"
                            value={newMenuItem.id}
                            onChange={handleMenuItemChange}
                        />

                        <FormInput
                            label="Name"
                            name="name"
                            placeholder="Enter item name"
                            value={newMenuItem.name}
                            onChange={handleMenuItemChange}
                        />

                        <FormInput
                            label="Price"
                            name="price"
                            type="number"
                            step="0.01"
                            placeholder="Enter price"
                            value={newMenuItem.price}
                            onChange={handleMenuItemChange}
                        />

                        <FormInput
                            label="Ingredients"
                            name="ingredients"
                            placeholder="Enter ingredients"
                            value={newMenuItem.ingredients}
                            onChange={handleMenuItemChange}
                        />

                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#073f70]">
                                Image Filename
                            </label>

                            <input
                                type="text"
                                name="image"
                                placeholder="Enter image filename or upload below"
                                value={newMenuItem.image}
                                onChange={handleMenuItemChange}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2"
                            />

                            <label
                                htmlFor="menu-image-upload"
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={async (e) => {
                                    e.preventDefault();

                                    const file = e.dataTransfer.files[0];
                                    if (!file) return;

                                    try {
                                        const filename = await uploadMenuImage(file);

                                        handleMenuItemChange({
                                            target: {
                                                name: "image",
                                                value: filename
                                            }
                                        });
                                    } catch (error) {
                                        alert(error.message);
                                    }
                                }}
                                className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-5 text-center"
                            >
                                <span className="text-sm font-medium text-[#073f70]">
                                    Drag an image here or click to upload
                                </span>
                                <span className="mt-1 text-xs text-gray-500">
                                    JPG, PNG or WEBP — maximum 5 MB
                                </span>
                            </label>

                            <input
                                id="menu-image-upload"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={async (e) => {
                                    const file = e.target.files[0];
                                    if (!file) return;

                                    try {
                                        const filename = await uploadMenuImage(file);
                                        handleMenuItemChange({
                                            target: {
                                                name: "image",
                                                value: filename
                                            }
                                        });
                                    } catch (error) {
                                        alert(error.message);
                                    }

                                    e.target.value = "";
                                }}
                            />
                        </div>

                        <FormInput
                            label="Description"
                            name="description"
                            placeholder="Enter description"
                            value={newMenuItem.description}
                            onChange={handleMenuItemChange}
                        />

                        <FormInput
                            label="Tags"
                            name="tags"
                            placeholder="e.g. Fish, Spicy, Sour"
                            value={newMenuItem.tags}
                            onChange={handleMenuItemChange}
                        />

                        <FormSelect
                            label="Category"
                            name="category_id"
                            value={newMenuItem.category_id}
                            onChange={handleMenuItemChange}
                            placeholder="Select a category"
                            options={categories.map((category) => [
                                String(category.id),
                                category.name,
                            ])}
                        />

                    </div>

                    <div className="mt-6 flex justify-end">
                        <FormButton label="Add Menu Item" />
                    </div>

                </form>

            </div>

        </section>
    );
};

// Orders Section
// Active orders, check requests and completed orders

const OrderSection = () => {

    const {
        orders,
        loadingOrders,
        error,
        addOrder,
        editOrder,
        deleteOrder,
        getOrders,
    } = useOrder();

    const {
        orderTypes,
        loadingOrderTypes,
        addOrderType,
        editOrderType,
        deleteOrderType,
    } = useOrderType();


    // ========================================
    // STATES
    // ========================================

    const [showAddOrder, setShowAddOrder] = useState(false);

    const [showCompletedOrders, setShowCompletedOrders] = useState(false);

    const [editingOrderId, setEditingOrderId] = useState(null);

    const [editingOrderTypeId, setEditingOrderTypeId] = useState(null);


    // ========================================
    // NEW ORDER
    // ========================================

    const [newOrder, setNewOrder] = useState({
        ID: "",
        order_date: "",
        status: "Pending",
        customer_ID: "",
        type_ID: "",
        table_ID: "",
    });


    // ========================================
    // EDIT ORDER
    // ========================================

    const [editOrderForm, setEditOrderForm] = useState({
        order_date: "",
        status: "",
        customer_ID: "",
        type_ID: "",
        table_ID: "",
    });


    // ========================================
    // NEW ORDER TYPE
    // ========================================

    const [newOrderType, setNewOrderType] = useState({
        ID: "",
        type: "",
    });


    // ========================================
    // EDIT ORDER TYPE
    // ========================================

    const [editOrderTypeForm, setEditOrderTypeForm] = useState({
        type: "",
    });


    // ========================================
    // ORDER TYPE HELPER
    // ========================================

    const getOrderTypeName = (typeId) => {
        const orderType = orderTypes.find(
            (item) => Number(item.id) === Number(typeId)
        );

        return orderType ? orderType.type : "-";
    };


    // ========================================
    // ADD ORDER
    // ========================================

    const handleAddOrder = async (e) => {
        e.preventDefault();

        try {
            await addOrder({
                ID: Number(newOrder.ID),
                order_date: newOrder.order_date,
                status: newOrder.status,
                customer_ID: Number(newOrder.customer_ID),
                type_ID: Number(newOrder.type_ID),
                table_ID: Number(newOrder.table_ID),
            });

            setNewOrder({
                ID: "",
                order_date: "",
                status: "Pending",
                customer_ID: "",
                type_ID: "",
                table_ID: "",
            });

            setShowAddOrder(false);

            await getOrders();

        } catch (error) {
            console.error(error);
        }
    };


    // ========================================
    // EDIT ORDER
    // ========================================

    const handleEditOrder = (order) => {

        setEditingOrderId(order.id);

        setEditOrderForm({
            order_date: order.order_date
                ? new Date(order.order_date)
                    .toISOString()
                    .slice(0, 16)
                : "",

            status: order.status ?? "",

            customer_ID: order.customer_id ?? "",

            type_ID: order.type_id ?? "",

            table_ID: order.table_id ?? "",
        });
    };


    // ========================================
    // SAVE ORDER
    // ========================================

    const handleSaveOrder = async (id) => {

        try {

            await editOrder(id, {
                order_date: editOrderForm.order_date,

                status: editOrderForm.status,

                customer_ID: Number(
                    editOrderForm.customer_ID
                ),

                type_ID: Number(
                    editOrderForm.type_ID
                ),

                table_ID: Number(
                    editOrderForm.table_ID
                ),
            });


            // Reload from PostgreSQL.
            // This guarantees that a status change
            // moves the order to the correct section.

            await getOrders();


            setEditingOrderId(null);

        } catch (error) {
            console.error(error);
        }
    };


    // ========================================
    // DELETE ORDER
    // ========================================

    const handleDeleteOrder = async (id) => {

        if (
            !window.confirm(
                "Are you sure you want to delete this order?"
            )
        ) {
            return;
        }

        try {

            await deleteOrder(id);

            await getOrders();

        } catch (error) {
            console.error(error);
        }
    };


    // ========================================
    // ADD ORDER TYPE
    // ========================================

    const handleAddOrderType = async (e) => {
        e.preventDefault();

        try {

            await addOrderType({
                ID: Number(newOrderType.ID),
                type: newOrderType.type,
            });

            setNewOrderType({
                ID: "",
                type: "",
            });

        } catch (error) {
            console.error(error);
        }
    };


    // ========================================
    // EDIT ORDER TYPE
    // ========================================

    const handleEditOrderType = (orderType) => {

        setEditingOrderTypeId(orderType.id);

        setEditOrderTypeForm({
            type: orderType.type,
        });
    };


    // ========================================
    // SAVE ORDER TYPE
    // ========================================

    const handleSaveOrderType = async (id) => {

        try {

            await editOrderType(id, {
                type: editOrderTypeForm.type,
            });

            setEditingOrderTypeId(null);

            setEditOrderTypeForm({
                type: "",
            });

        } catch (error) {
            console.error(error);
        }
    };


    // ========================================
    // DELETE ORDER TYPE
    // ========================================

    const handleDeleteOrderType = async (id) => {

        if (
            !window.confirm(
                "Are you sure you want to delete this order type?"
            )
        ) {
            return;
        }

        try {

            await deleteOrderType(id);

        } catch (error) {
            console.error(error);
        }
    };


    // ========================================
    // SEPARATE ORDERS
    // ========================================

    const activeOrders = orders.filter((order) => {

        const status = String(
            order.status || ""
        ).toLowerCase();

        return (
            status === "pending" ||
            status === "preparing" ||
            status === "ready"
        );
    });


    const completedOrders = orders.filter((order) => {

        const status = String(
            order.status || ""
        ).toLowerCase();

        return status === "completed";
    });


    // ========================================
    // ORDER TABLE
    // ========================================

    const renderOrderTable = (
        orderList,
        emptyMessage
    ) => {

        return (
            <div className="overflow-x-auto rounded-xl border border-[#073f7015] bg-white shadow-sm">

                <table className="w-full min-w-[900px] border-collapse">

                    <thead>

                        <tr className="bg-[#f8f6ef]">

                            {[
                                "Order ID",
                                "Customer",
                                "Type",
                                "Date",
                                "Status",
                                "Table",
                                "Actions",
                            ].map((column) => (

                                <th
                                    key={column}
                                    className="border-b border-[#073f7015] px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#073f70]"
                                >
                                    {column}
                                </th>

                            ))}

                        </tr>

                    </thead>


                    <tbody>

                        {orderList.length === 0 ? (

                            <tr>

                                <td
                                    colSpan={7}
                                    className="px-5 py-10 text-center text-sm text-[#073f70]"
                                >
                                    {emptyMessage}
                                </td>

                            </tr>

                        ) : (

                            orderList.map((order) => {

                                const isEditing =
                                    editingOrderId === order.id;


                                return (
                                    <tr
                                        key={order.id}
                                        className="border-b border-[#073f7010] last:border-b-0"
                                    >

                                        {/* ORDER ID */}

                                        <td className="px-5 py-4 font-medium text-[#073f70]">

                                            {order.id}

                                        </td>


                                        {/* CUSTOMER */}

                                        <td className="px-5 py-4 text-sm text-[#073f70]">

                                            {isEditing ? (

                                                <input
                                                    type="number"
                                                    value={
                                                        editOrderForm.customer_ID
                                                    }
                                                    onChange={(e) =>
                                                        setEditOrderForm({
                                                            ...editOrderForm,
                                                            customer_ID:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="w-24 rounded-lg border border-[#073f7030] bg-white px-3 py-2 text-sm text-[#073f70] outline-none focus:border-[#074d86]"
                                                />

                                            ) : (

                                                order.customer_id

                                            )}

                                        </td>


                                        {/* ORDER TYPE */}

                                        <td className="px-5 py-4 text-sm text-[#073f70]">

                                            {isEditing ? (

                                                <select
                                                    value={
                                                        editOrderForm.type_ID
                                                    }
                                                    onChange={(e) =>
                                                        setEditOrderForm({
                                                            ...editOrderForm,
                                                            type_ID:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="rounded-lg border border-[#073f7030] bg-white px-3 py-2 text-sm text-[#073f70] outline-none focus:border-[#074d86]"
                                                >

                                                    <option value="">
                                                        Select Type
                                                    </option>

                                                    {orderTypes.map(
                                                        (type) => (

                                                            <option
                                                                key={type.id}
                                                                value={type.id}
                                                            >
                                                                {type.type}
                                                            </option>

                                                        )
                                                    )}

                                                </select>

                                            ) : (

                                                getOrderTypeName(
                                                    order.type_id
                                                )

                                            )}

                                        </td>


                                        {/* DATE */}

                                        <td className="px-5 py-4 text-sm text-[#073f70]">

                                            {isEditing ? (

                                                <input
                                                    type="datetime-local"
                                                    value={
                                                        editOrderForm.order_date
                                                    }
                                                    onChange={(e) =>
                                                        setEditOrderForm({
                                                            ...editOrderForm,
                                                            order_date:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="rounded-lg border border-[#073f7030] bg-white px-3 py-2 text-sm text-[#073f70] outline-none focus:border-[#074d86]"
                                                />

                                            ) : order.order_date ? (

                                                new Date(
                                                    order.order_date
                                                ).toLocaleString()

                                            ) : (

                                                "-"

                                            )}

                                        </td>


                                        {/* STATUS */}

                                        <td className="px-5 py-4 text-sm text-[#073f70]">

                                            {isEditing ? (

                                                <select
                                                    value={
                                                        editOrderForm.status
                                                    }
                                                    onChange={(e) =>
                                                        setEditOrderForm({
                                                            ...editOrderForm,
                                                            status:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="rounded-lg border border-[#073f7030] bg-white px-3 py-2 text-sm text-[#073f70] outline-none focus:border-[#074d86]"
                                                >

                                                    <option value="Pending">
                                                        Pending
                                                    </option>

                                                    <option value="Preparing">
                                                        Preparing
                                                    </option>

                                                    <option value="Ready">
                                                        Ready
                                                    </option>

                                                    <option value="Completed">
                                                        Completed
                                                    </option>

                                                    <option value="Cancelled">
                                                        Cancelled
                                                    </option>

                                                </select>

                                            ) : (

                                                order.status

                                            )}

                                        </td>


                                        {/* TABLE */}

                                        <td className="px-5 py-4 text-sm text-[#073f70]">

                                            {isEditing ? (

                                                <input
                                                    type="number"
                                                    value={
                                                        editOrderForm.table_ID
                                                    }
                                                    onChange={(e) =>
                                                        setEditOrderForm({
                                                            ...editOrderForm,
                                                            table_ID:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="w-20 rounded-lg border border-[#073f7030] bg-white px-3 py-2 text-sm text-[#073f70] outline-none focus:border-[#074d86]"
                                                />

                                            ) : (

                                                order.table_id

                                            )}

                                        </td>


                                        {/* ACTIONS */}

                                        <td className="px-5 py-4">

                                            {isEditing ? (

                                                <div className="flex gap-2">

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleSaveOrder(
                                                                order.id
                                                            )
                                                        }
                                                        className="rounded-lg border border-[#073f7030] px-3 py-2 text-xs font-medium text-[#073f70] transition hover:bg-[#073f7010]"
                                                    >
                                                        Save
                                                    </button>


                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setEditingOrderId(
                                                                null
                                                            )
                                                        }
                                                        className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
                                                    >
                                                        Cancel
                                                    </button>

                                                </div>

                                            ) : (

                                                <div className="flex gap-2">

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleEditOrder(
                                                                order
                                                            )
                                                        }
                                                        className="rounded-lg border border-[#073f7030] px-3 py-2 text-xs font-medium text-[#073f70] transition hover:bg-[#073f7010]"
                                                    >
                                                        Edit
                                                    </button>


                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDeleteOrder(
                                                                order.id
                                                            )
                                                        }
                                                        className="rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            )}

                                        </td>

                                    </tr>
                                );
                            })

                        )}

                    </tbody>

                </table>

            </div>
        );
    };


    // ========================================
    // RETURN
    // ========================================

    return (
        <section className="space-y-8">

            <SectionHeader
                title="Order Management"
                description="View and manage restaurant orders, order types, and order status."
            />


            {/* ========================================
                ADD ORDER BUTTON
            ======================================== */}

            <div className="flex justify-end">

                <button
                    type="button"
                    onClick={() =>
                        setShowAddOrder(!showAddOrder)
                    }
                    className="rounded-lg bg-[#073f70] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#074d86]"
                >
                    {showAddOrder
                        ? "Cancel"
                        : "+ Add Order"}
                </button>

            </div>


            {/* ========================================
                ADD ORDER FORM
            ======================================== */}

            {showAddOrder && (

                <div className="rounded-xl border border-[#073f7015] bg-white p-6 shadow-sm">

                    <h3 className="text-lg font-semibold text-[#073f70]">
                        Add Order
                    </h3>

                    <form
                        onSubmit={handleAddOrder}
                        className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
                    >

                        <FormInput
                            label="Order ID"
                            type="number"
                            value={newOrder.ID}
                            onChange={(e) =>
                                setNewOrder({
                                    ...newOrder,
                                    ID: e.target.value,
                                })
                            }
                        />


                        <FormInput
                            label="Customer ID"
                            type="number"
                            value={newOrder.customer_ID}
                            onChange={(e) =>
                                setNewOrder({
                                    ...newOrder,
                                    customer_ID:
                                        e.target.value,
                                })
                            }
                        />


                        {/* ORDER TYPE */}

                        <div>

                            <label className="mb-2 block text-sm font-medium text-[#073f70]">
                                Order Type
                            </label>

                            <select
                                value={newOrder.type_ID}
                                onChange={(e) =>
                                    setNewOrder({
                                        ...newOrder,
                                        type_ID:
                                            e.target.value,
                                    })
                                }
                                required
                                className="w-full rounded-lg border border-[#073f7020] bg-[#fffdf8] px-4 py-2.5 text-sm text-[#073f70] outline-none transition focus:border-[#074d86] focus:ring-1 focus:ring-[#074d86]"
                            >

                                <option value="">
                                    Select order type
                                </option>

                                {orderTypes.map((type) => (

                                    <option
                                        key={type.id}
                                        value={type.id}
                                    >
                                        {type.type}
                                    </option>

                                ))}

                            </select>

                        </div>


                        {/* STATUS */}

                        <div>

                            <label className="mb-2 block text-sm font-medium text-[#073f70]">
                                Status
                            </label>

                            <select
                                value={newOrder.status}
                                onChange={(e) =>
                                    setNewOrder({
                                        ...newOrder,
                                        status:
                                            e.target.value,
                                    })
                                }
                                className="w-full rounded-lg border border-[#073f7020] bg-[#fffdf8] px-4 py-2.5 text-sm text-[#073f70] outline-none transition focus:border-[#074d86] focus:ring-1 focus:ring-[#074d86]"
                            >

                                <option value="Pending">
                                    Pending
                                </option>

                                <option value="Preparing">
                                    Preparing
                                </option>

                                <option value="Ready">
                                    Ready
                                </option>

                                <option value="Completed">
                                    Completed
                                </option>

                                <option value="Cancelled">
                                    Cancelled
                                </option>

                            </select>

                        </div>


                        <FormInput
                            label="Table ID"
                            type="number"
                            value={newOrder.table_ID}
                            onChange={(e) =>
                                setNewOrder({
                                    ...newOrder,
                                    table_ID:
                                        e.target.value,
                                })
                            }
                        />


                        <FormInput
                            label="Order Date"
                            type="datetime-local"
                            value={newOrder.order_date}
                            onChange={(e) =>
                                setNewOrder({
                                    ...newOrder,
                                    order_date:
                                        e.target.value,
                                })
                            }
                        />


                        <div className="flex items-end">

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-[#073f70] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#074d86]"
                            >
                                Save Order
                            </button>

                        </div>

                    </form>

                </div>

            )}


            {/* ========================================
                PENDING / IN-PROCESS ORDERS
            ======================================== */}

            <div>

                <div className="mb-4">

                    <h3 className="text-xl font-semibold text-[#073f70]">
                        Pending / In-Process Orders
                    </h3>

                    <p className="mt-1 text-sm text-[#073f7070]">
                        Orders that are pending, being prepared, or ready.
                    </p>

                </div>


                {loadingOrders ? (

                    <div className="rounded-xl border border-[#073f7015] bg-white p-6 text-sm text-[#073f70]">
                        Loading orders...
                    </div>

                ) : error ? (

                    <div className="rounded-xl border border-[#073f7015] bg-white p-6 text-sm text-red-600">
                        {error}
                    </div>

                ) : (

                    renderOrderTable(
                        activeOrders,
                        "No pending or in-process orders."
                    )

                )}

            </div>


            {/* ========================================
                COMPLETED ORDERS
            ======================================== */}

            <div>

                <button
                    type="button"
                    onClick={() =>
                        setShowCompletedOrders(
                            !showCompletedOrders
                        )
                    }
                    className="flex w-full items-center justify-between rounded-xl border border-[#073f7015] bg-white px-5 py-4 text-left shadow-sm transition hover:bg-[#fffdf8]"
                >

                    <div>

                        <h3 className="text-xl font-semibold text-[#073f70]">
                            Completed Orders
                        </h3>

                        <p className="mt-1 text-sm text-[#073f7070]">
                            {completedOrders.length} completed{" "}
                            {completedOrders.length === 1
                                ? "order"
                                : "orders"}
                        </p>

                    </div>

                    <span className="text-xl text-[#073f70]">
                        {showCompletedOrders ? "↑" : "↓"}
                    </span>

                </button>


                {showCompletedOrders && (

                    <div className="mt-4">

                        {renderOrderTable(
                            completedOrders,
                            "No completed orders."
                        )}

                    </div>

                )}

            </div>


            {/* ========================================
                ORDER TYPES
            ======================================== */}

            <div>

                <div className="mb-4">

                    <h3 className="text-xl font-semibold text-[#073f70]">
                        Order Types
                    </h3>

                    <p className="mt-1 text-sm text-[#073f7070]">
                        Manage the available order types.
                    </p>

                </div>


                {/* ADD ORDER TYPE */}

                <div className="mb-4 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-5 shadow-sm">

                    <form
                        onSubmit={handleAddOrderType}
                        className="grid grid-cols-1 gap-4 md:grid-cols-3"
                    >

                        <FormInput
                            label="Order Type ID"
                            type="number"
                            value={newOrderType.ID}
                            onChange={(e) =>
                                setNewOrderType({
                                    ...newOrderType,
                                    ID: e.target.value,
                                })
                            }
                        />


                        <FormInput
                            label="Type"
                            value={newOrderType.type}
                            onChange={(e) =>
                                setNewOrderType({
                                    ...newOrderType,
                                    type: e.target.value,
                                })
                            }
                        />


                        <div className="flex items-end">

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-[#073f70] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#074d86]"
                            >
                                Add Order Type
                            </button>

                        </div>

                    </form>

                </div>


                {/* ORDER TYPE TABLE */}

                <div className="overflow-x-auto rounded-xl border border-[#073f7015] bg-white shadow-sm">

                    {loadingOrderTypes ? (

                        <div className="p-6 text-sm text-[#073f70]">
                            Loading order types...
                        </div>

                    ) : (

                        <table className="w-full">

                            <thead>

                                <tr className="bg-[#f8f6ef]">

                                    <th className="border-b border-[#073f7015] px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#073f70]">
                                        Order Type ID
                                    </th>

                                    <th className="border-b border-[#073f7015] px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#073f70]">
                                        Type
                                    </th>

                                    <th className="border-b border-[#073f7015] px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#073f70]">
                                        Actions
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {orderTypes.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan={3}
                                            className="px-5 py-10 text-center text-sm text-[#073f70]"
                                        >
                                            No order types found.
                                        </td>

                                    </tr>

                                ) : (

                                    orderTypes.map((type) => {

                                        const isEditing =
                                            editingOrderTypeId ===
                                            type.id;


                                        return (
                                            <tr
                                                key={type.id}
                                                className="border-b border-[#073f7010] last:border-b-0"
                                            >

                                                <td className="px-5 py-4 font-medium text-[#073f70]">
                                                    {type.id}
                                                </td>


                                                <td className="px-5 py-4 text-sm text-[#073f70]">

                                                    {isEditing ? (

                                                        <input
                                                            value={
                                                                editOrderTypeForm.type
                                                            }
                                                            onChange={(e) =>
                                                                setEditOrderTypeForm({
                                                                    type:
                                                                        e.target.value,
                                                                })
                                                            }
                                                            className="rounded-lg border border-[#073f7030] bg-white px-3 py-2 text-sm text-[#073f70] outline-none focus:border-[#074d86]"
                                                        />

                                                    ) : (

                                                        type.type

                                                    )}

                                                </td>


                                                <td className="px-5 py-4">

                                                    {isEditing ? (

                                                        <div className="flex gap-2">

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleSaveOrderType(
                                                                        type.id
                                                                    )
                                                                }
                                                                className="rounded-lg border border-[#073f7030] px-3 py-2 text-xs font-medium text-[#073f70] transition hover:bg-[#073f7010]"
                                                            >
                                                                Save
                                                            </button>


                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setEditingOrderTypeId(
                                                                        null
                                                                    )
                                                                }
                                                                className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
                                                            >
                                                                Cancel
                                                            </button>

                                                        </div>

                                                    ) : (

                                                        <div className="flex gap-2">

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleEditOrderType(
                                                                        type
                                                                    )
                                                                }
                                                                className="rounded-lg border border-[#073f7030] px-3 py-2 text-xs font-medium text-[#073f70] transition hover:bg-[#073f7010]"
                                                            >
                                                                Edit
                                                            </button>


                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleDeleteOrderType(
                                                                        type.id
                                                                    )
                                                                }
                                                                className="rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                                                            >
                                                                Delete
                                                            </button>

                                                        </div>

                                                    )}

                                                </td>

                                            </tr>
                                        );
                                    })

                                )}

                            </tbody>

                        </table>

                    )}

                </div>

            </div>

        </section>
    );
};

const OrderTable = ({ showDetails, onDetails }) => {
    return (
        <div className="overflow-x-auto rounded-lg border border-[#073f7015]">
            <table className="w-full min-w-[900px] border-collapse">
                <thead>
                    <tr className="bg-[#f8f6ef]">
                        {[
                            "Order ID",
                            "Customer",
                            "Type",
                            "Date",
                            "Status",
                            "Total",
                            "Actions",
                        ].map((column) => (
                            <th
                                key={column}
                                className="border-b border-[#073f7015] px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#073f7080]"
                            >
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td
                            colSpan={7}
                            className="px-4 py-10 text-center text-sm text-[#073f7060]"
                        >
                            Order data will be displayed here.
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

const OrderDetails = () => {
    return (
        <div className="mt-6 rounded-lg border border-[#073f7015] bg-[#f8f6ef] p-4 sm:p-5">
            <h4 className="text-base font-semibold text-[#073f70]">
                Order Details
            </h4>

            <p className="mt-1 text-sm text-[#073f7070]">
                Menu items, quantities, and order-specific information will appear here.
            </p>

            <div className="mt-5 overflow-x-auto rounded-lg border border-[#073f7015] bg-white">
                <table className="w-full min-w-[650px] border-collapse">
                    <thead>
                        <tr className="bg-[#f8f6ef]">
                            {["Order ID", "Menu Item", "Quantity", "Unit Price", "Subtotal"].map((column) => (
                                <th
                                    key={column}
                                    className="border-b border-[#073f7015] px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#073f7080]"
                                >
                                    {column}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colSpan={5} className="px-4 py-8 text-center text-sm text-[#073f7060]">
                                Order detail data will be displayed here.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-lg border border-[#073f7015] bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#073f7080]">
                        Delivery / Pickup Information
                    </p>
                    <p className="mt-2 text-sm text-[#073f7060]">
                        Delivery address or pickup information will appear here depending on the order type.
                    </p>
                </div>

                <div className="rounded-lg border border-[#073f7015] bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#073f7080]">
                        Payment
                    </p>
                    <p className="mt-2 text-sm text-[#073f7060]">
                        Payment information for this order will appear here.
                    </p>
                </div>
            </div>
        </div>
    );
};

// Customer Section
const CustomerSection = () => {
    const {
        customers,
        loadingCustomers,
        error,
        addCustomer,
        editCustomer,
        deleteCustomer,
        getCustomers,
    } = useCustomer();

    const emptyCustomer = {
        id: "",
        first_name: "",
        last_name: "",
        phone_number: "",
        email: "",
    };

    const [customerForm, setCustomerForm] = useState(emptyCustomer);

    const [editingCustomerId, setEditingCustomerId] = useState(null);
    const [customerDraft, setCustomerDraft] = useState({});

    const [showAddForm, setShowAddForm] = useState(false);

    const [notice, setNotice] = useState(null);
    const [busy, setBusy] = useState(false);

    // Clear temporary messages
    useEffect(() => {
        if (!notice) return;

        const timeout = setTimeout(() => {
            setNotice(null);
        }, 4000);

        return () => clearTimeout(timeout);
    }, [notice]);

    // Handle add customer form fields
    const setCustomerField = (key, value) => {
        setCustomerForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // Handle edit fields inside the table
    const setCustomerDraftField = (key, value) => {
        setCustomerDraft((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // Add customer
    const handleAddCustomer = async (event) => {
        event.preventDefault();

        setBusy(true);

        try {
            await addCustomer({
                id: Number(customerForm.id),
                first_name: customerForm.first_name.trim(),
                last_name: customerForm.last_name.trim(),
                phone_number: customerForm.phone_number.trim(),
                email: customerForm.email.trim(),
            });

            await getCustomers();

            setCustomerForm(emptyCustomer);
            setShowAddForm(false);

            setNotice({
                type: "success",
                text: "Customer added successfully.",
            });
        } catch (err) {
            console.error(err);

            setNotice({
                type: "error",
                text: err?.message || "Failed to add customer.",
            });
        } finally {
            setBusy(false);
        }
    };

    // Start editing a customer
    const startCustomerEdit = (customer) => {
        setEditingCustomerId(customer.id);

        setCustomerDraft({
            first_name: customer.first_name ?? "",
            last_name: customer.last_name ?? "",
            phone_number: customer.phone_number ?? "",
            email: customer.email ?? "",
        });
    };

    // Cancel editing
    const cancelCustomerEdit = () => {
        setEditingCustomerId(null);
        setCustomerDraft({});
    };

    // Save edited customer
    const saveCustomer = async (id) => {
        setBusy(true);

        try {
            await editCustomer(id, {
                first_name: customerDraft.first_name.trim(),
                last_name: customerDraft.last_name.trim(),
                phone_number: customerDraft.phone_number.trim(),
                email: customerDraft.email.trim(),
            });

            await getCustomers();

            setEditingCustomerId(null);
            setCustomerDraft({});

            setNotice({
                type: "success",
                text: "Customer updated successfully.",
            });
        } catch (err) {
            console.error(err);

            setNotice({
                type: "error",
                text: err?.message || "Failed to edit customer.",
            });
        } finally {
            setBusy(false);
        }
    };

    // Delete customer
    const handleDeleteCustomer = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this customer?"
        );

        if (!confirmed) {
            return;
        }

        setBusy(true);

        try {
            await deleteCustomer(id);

            setNotice({
                type: "success",
                text: "Customer deleted successfully.",
            });
        } catch (err) {
            console.error(err);

            setNotice({
                type: "error",
                text: err?.message || "Failed to delete customer.",
            });
        } finally {
            setBusy(false);
        }
    };

    return (
        <section>
            <SectionHeader
                title="Customer Management"
                description="Manage restaurant customers and their information."
            />

            {notice && (
                <div
                    className={`mt-6 rounded-lg border px-4 py-3 text-sm ${notice.type === "success"
                        ? "border-green-200 bg-green-50 text-green-700"
                        : "border-red-200 bg-red-50 text-red-700"
                        }`}
                >
                    {notice.text}
                </div>
            )}

            {/* Customers table */}

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-[#073f70]">
                            Customers
                        </h3>

                        <p className="mt-1 text-sm text-[#073f7070]">
                            View and manage restaurant customers.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            setCustomerForm(emptyCustomer);
                            setShowAddForm(true);
                        }}
                        className="rounded-lg bg-[#073f70] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#052f55]"
                    >
                        Add Customer
                    </button>
                </div>

                <div className="mt-6 overflow-x-auto">
                    {loadingCustomers ? (
                        <p className="py-8 text-center text-sm text-[#073f7070]">
                            Loading customers...
                        </p>
                    ) : customers.length === 0 ? (
                        <p className="py-8 text-center text-sm text-[#073f7070]">
                            No customers found.
                        </p>
                    ) : (
                        <table className="w-full min-w-[850px] border-collapse">
                            <thead>
                                <tr className="border-b border-[#073f7015] text-left">
                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        ID
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        First Name
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Last Name
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Phone
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Email
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {customers.map((customer) => {
                                    const isEditing =
                                        editingCustomerId === customer.id;

                                    return (
                                        <tr
                                            key={customer.id}
                                            className="border-b border-[#073f7010]"
                                        >
                                            {/* ID */}

                                            <td className="px-4 py-4 text-sm text-[#073f70]">
                                                {customer.id}
                                            </td>

                                            {/* First Name */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <input
                                                        type="text"
                                                        value={
                                                            customerDraft.first_name
                                                        }
                                                        onChange={(e) =>
                                                            setCustomerDraftField(
                                                                "first_name",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-md border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {customer.first_name}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Last Name */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <input
                                                        type="text"
                                                        value={
                                                            customerDraft.last_name
                                                        }
                                                        onChange={(e) =>
                                                            setCustomerDraftField(
                                                                "last_name",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-md border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {customer.last_name}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Phone */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <input
                                                        type="tel"
                                                        value={
                                                            customerDraft.phone_number
                                                        }
                                                        onChange={(e) =>
                                                            setCustomerDraftField(
                                                                "phone_number",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-md border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {customer.phone_number}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Email */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <input
                                                        type="email"
                                                        value={
                                                            customerDraft.email
                                                        }
                                                        onChange={(e) =>
                                                            setCustomerDraftField(
                                                                "email",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-md border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {customer.email}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Actions */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <div className="flex gap-2">
                                                        <button
                                                            type="button"
                                                            disabled={busy}
                                                            onClick={() =>
                                                                saveCustomer(
                                                                    customer.id
                                                                )
                                                            }
                                                            className="rounded-md bg-[#073f70] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#052f55] disabled:opacity-50"
                                                        >
                                                            Save
                                                        </button>

                                                        <button
                                                            type="button"
                                                            disabled={busy}
                                                            onClick={
                                                                cancelCustomerEdit
                                                            }
                                                            className="rounded-md border border-[#073f7030] px-3 py-1.5 text-xs font-medium text-[#073f70] hover:bg-[#073f7008] disabled:opacity-50"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="flex gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                startCustomerEdit(
                                                                    customer
                                                                )
                                                            }
                                                            className="rounded-md border border-[#073f7025] px-3 py-1.5 text-xs font-medium text-[#073f70] hover:bg-[#073f7008]"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            disabled={busy}
                                                            onClick={() =>
                                                                handleDeleteCustomer(
                                                                    customer.id
                                                                )
                                                            }
                                                            className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Add customer form */}

            {showAddForm && (
                <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-[#073f70]">
                                Add New Customer
                            </h3>

                            <p className="mt-1 text-sm text-[#073f7070]">
                                Add a new customer to the restaurant system.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                setShowAddForm(false);
                                setCustomerForm(emptyCustomer);
                            }}
                            className="text-sm text-[#073f7070] hover:text-[#073f70]"
                        >
                            Cancel
                        </button>
                    </div>

                    <form
                        onSubmit={handleAddCustomer}
                        className="mt-6"
                    >
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <FormInput
                                label="ID"
                                type="number"
                                value={customerForm.id}
                                onChange={(e) =>
                                    setCustomerField(
                                        "id",
                                        e.target.value
                                    )
                                }
                                placeholder="Enter customer ID"
                            />

                            <FormInput
                                label="First Name"
                                value={customerForm.first_name}
                                onChange={(e) =>
                                    setCustomerField(
                                        "first_name",
                                        e.target.value
                                    )
                                }
                                placeholder="Enter first name"
                            />

                            <FormInput
                                label="Last Name"
                                value={customerForm.last_name}
                                onChange={(e) =>
                                    setCustomerField(
                                        "last_name",
                                        e.target.value
                                    )
                                }
                                placeholder="Enter last name"
                            />

                            <FormInput
                                label="Phone"
                                type="tel"
                                value={customerForm.phone_number}
                                onChange={(e) =>
                                    setCustomerField(
                                        "phone_number",
                                        e.target.value
                                    )
                                }
                                placeholder="Enter phone number"
                            />

                            <FormInput
                                label="Email"
                                type="email"
                                value={customerForm.email}
                                onChange={(e) =>
                                    setCustomerField(
                                        "email",
                                        e.target.value
                                    )
                                }
                                placeholder="Enter email address"
                            />
                        </div>

                        <div className="mt-6 flex justify-end">
                            <FormButton
                                label={
                                    busy
                                        ? "Adding..."
                                        : "Add Customer"
                                }
                            />
                        </div>
                    </form>
                </div>
            )}
        </section>
    );
};

// Payment Section
const PaymentSection = () => {
    const {
        payments,
        loadingPayments,
        error,
        addPayment,
        editPayment,
        deletePayment,
        getPayments,
    } = usePayment();

    const emptyPayment = {
        id: "",
        order_id: "",
        amount: "",
        payment_date: "",
        payment_method: "cash",
        status: "paid",
    };

    const [paymentForm, setPaymentForm] = useState(emptyPayment);

    const [editingPaymentId, setEditingPaymentId] = useState(null);
    const [paymentDraft, setPaymentDraft] = useState({});

    const [showAddForm, setShowAddForm] = useState(false);

    const [notice, setNotice] = useState(null);
    const [busy, setBusy] = useState(false);

    // Clear temporary messages
    useEffect(() => {
        if (!notice) return;

        const timeout = setTimeout(() => {
            setNotice(null);
        }, 4000);

        return () => clearTimeout(timeout);
    }, [notice]);

    // Handle add payment form fields
    const setPaymentField = (key, value) => {
        setPaymentForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // Handle edit fields inside the table
    const setPaymentDraftField = (key, value) => {
        setPaymentDraft((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // Add payment
    const handleAddPayment = async (event) => {
        event.preventDefault();

        setBusy(true);

        try {
            await addPayment({
                id: Number(paymentForm.id),
                order_id: Number(paymentForm.order_id),
                amount: Number(paymentForm.amount),
                payment_date: paymentForm.payment_date,
                payment_method: paymentForm.payment_method,
                status: paymentForm.status,
            });

            await getPayments();

            setPaymentForm(emptyPayment);
            setShowAddForm(false);

            setNotice({
                type: "success",
                text: "Payment added successfully.",
            });
        } catch (err) {
            console.error(err);

            setNotice({
                type: "error",
                text: err?.message || "Failed to add payment.",
            });
        } finally {
            setBusy(false);
        }
    };

    // Start editing a payment
    const startPaymentEdit = (payment) => {
        setEditingPaymentId(payment.id);

        setPaymentDraft({
            order_id: payment.order_id ?? "",
            amount: payment.amount ?? "",
            payment_date: payment.payment_date
                ? String(payment.payment_date).slice(0, 10)
                : "",
            payment_method: payment.payment_method ?? "cash",
            status: payment.status ?? "Pending",
        });
    };

    // Cancel editing
    const cancelPaymentEdit = () => {
        setEditingPaymentId(null);
        setPaymentDraft({});
    };

    // Save edited payment
    const savePayment = async (id) => {
        setBusy(true);

        try {
            await editPayment(id, {
                order_id: Number(paymentDraft.order_id),
                amount: Number(paymentDraft.amount),
                payment_date: paymentDraft.payment_date,
                payment_method: paymentDraft.payment_method,
                status: paymentDraft.status,
            });

            await getPayments();

            setEditingPaymentId(null);
            setPaymentDraft({});

            setNotice({
                type: "success",
                text: "Payment updated successfully.",
            });
        } catch (err) {
            console.error(err);

            setNotice({
                type: "error",
                text: err?.message || "Failed to edit payment.",
            });
        } finally {
            setBusy(false);
        }
    };

    // Delete payment
    const handleDeletePayment = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this payment?"
        );

        if (!confirmed) {
            return;
        }

        setBusy(true);

        try {
            await deletePayment(id);

            setNotice({
                type: "success",
                text: "Payment deleted successfully.",
            });
        } catch (err) {
            console.error(err);

            setNotice({
                type: "error",
                text: err?.message || "Failed to delete payment.",
            });
        } finally {
            setBusy(false);
        }
    };

    return (
        <section>
            <SectionHeader
                title="Payment Management"
                description="View and manage payments connected to restaurant orders."
            />

            {notice && (
                <div
                    className={`mt-6 rounded-lg border px-4 py-3 text-sm ${notice.type === "success"
                        ? "border-green-200 bg-green-50 text-green-700"
                        : "border-red-200 bg-red-50 text-red-700"
                        }`}
                >
                    {notice.text}
                </div>
            )}

            {error && (
                <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {/* Payments table */}

            <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-[#073f70]">
                            Payments
                        </h3>

                        <p className="mt-1 text-sm text-[#073f7070]">
                            View and manage restaurant payments.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            setPaymentForm(emptyPayment);
                            setShowAddForm(true);
                        }}
                        className="rounded-lg bg-[#073f70] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#052f55]"
                    >
                        Add Payment
                    </button>
                </div>

                <div className="mt-6 overflow-x-auto">
                    {loadingPayments ? (
                        <p className="py-8 text-center text-sm text-[#073f7070]">
                            Loading payments...
                        </p>
                    ) : payments.length === 0 ? (
                        <p className="py-8 text-center text-sm text-[#073f7070]">
                            No payments found.
                        </p>
                    ) : (
                        <table className="w-full min-w-[1000px] border-collapse">
                            <thead>
                                <tr className="border-b border-[#073f7015] text-left">
                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Payment ID
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Order ID
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Amount
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Payment Date
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Method
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Status
                                    </th>

                                    <th className="px-4 py-3 text-sm font-semibold text-[#073f70]">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {payments.map((payment) => {
                                    const isEditing =
                                        editingPaymentId === payment.id;

                                    return (
                                        <tr
                                            key={payment.id}
                                            className="border-b border-[#073f7010]"
                                        >
                                            {/* Payment ID */}

                                            <td className="px-4 py-4 text-sm text-[#073f70]">
                                                {payment.id}
                                            </td>

                                            {/* Order ID */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <input
                                                        type="number"
                                                        value={
                                                            paymentDraft.order_id
                                                        }
                                                        onChange={(e) =>
                                                            setPaymentDraftField(
                                                                "order_id",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-md border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {payment.order_id}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Amount */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <input
                                                        type="number"
                                                        step="0.01"
                                                        value={
                                                            paymentDraft.amount
                                                        }
                                                        onChange={(e) =>
                                                            setPaymentDraftField(
                                                                "amount",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-md border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        ${Number(
                                                            payment.amount
                                                        ).toFixed(2)}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Payment Date */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <input
                                                        type="date"
                                                        value={
                                                            paymentDraft.payment_date
                                                        }
                                                        onChange={(e) =>
                                                            setPaymentDraftField(
                                                                "payment_date",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-md border border-[#073f7030] px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    />
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {payment.payment_date
                                                            ? String(
                                                                payment.payment_date
                                                            ).slice(0, 10)
                                                            : ""}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Payment Method */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <select
                                                        value={
                                                            paymentDraft.payment_method
                                                        }
                                                        onChange={(e) =>
                                                            setPaymentDraftField(
                                                                "payment_method",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-md border border-[#073f7030] bg-white px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    >
                                                        <option value="cash">
                                                            Cash
                                                        </option>
                                                    </select>
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {payment.payment_method}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Status */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <select
                                                        value={
                                                            paymentDraft.status
                                                        }
                                                        onChange={(e) =>
                                                            setPaymentDraftField(
                                                                "status",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-md border border-[#073f7030] bg-white px-3 py-2 text-sm outline-none focus:border-[#073f70]"
                                                    >
                                                        <option value="Paid">Paid</option>
                                                        <option value="Pending">Pending</option>
                                                    </select>
                                                ) : (
                                                    <span className="text-sm text-[#073f70]">
                                                        {payment.status}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Actions */}

                                            <td className="px-4 py-4">
                                                {isEditing ? (
                                                    <div className="flex gap-2">
                                                        <button
                                                            type="button"
                                                            disabled={busy}
                                                            onClick={() =>
                                                                savePayment(
                                                                    payment.id
                                                                )
                                                            }
                                                            className="rounded-md bg-[#073f70] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#052f55] disabled:opacity-50"
                                                        >
                                                            Save
                                                        </button>

                                                        <button
                                                            type="button"
                                                            disabled={busy}
                                                            onClick={
                                                                cancelPaymentEdit
                                                            }
                                                            className="rounded-md border border-[#073f7030] px-3 py-1.5 text-xs font-medium text-[#073f70] hover:bg-[#073f7008] disabled:opacity-50"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="flex gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                startPaymentEdit(
                                                                    payment
                                                                )
                                                            }
                                                            className="rounded-md border border-[#073f7025] px-3 py-1.5 text-xs font-medium text-[#073f70] hover:bg-[#073f7008]"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            disabled={busy}
                                                            onClick={() =>
                                                                handleDeletePayment(
                                                                    payment.id
                                                                )
                                                            }
                                                            className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Add payment form */}

            {showAddForm && (
                <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-[#073f70]">
                                Add Payment
                            </h3>

                            <p className="mt-1 text-sm text-[#073f7070]">
                                Record a payment for an order.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                setShowAddForm(false);
                                setPaymentForm(emptyPayment);
                            }}
                            className="text-sm text-[#073f7070] hover:text-[#073f70]"
                        >
                            Cancel
                        </button>
                    </div>

                    <form
                        onSubmit={handleAddPayment}
                        className="mt-6"
                    >
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <FormInput
                                label="Payment ID"
                                type="number"
                                value={paymentForm.id}
                                onChange={(e) =>
                                    setPaymentField(
                                        "id",
                                        e.target.value
                                    )
                                }
                                placeholder="Enter payment ID"
                            />

                            <FormInput
                                label="Order ID"
                                type="number"
                                value={paymentForm.order_id}
                                onChange={(e) =>
                                    setPaymentField(
                                        "order_id",
                                        e.target.value
                                    )
                                }
                                placeholder="Enter order ID"
                            />

                            <FormInput
                                label="Amount"
                                type="number"
                                value={paymentForm.amount}
                                onChange={(e) =>
                                    setPaymentField(
                                        "amount",
                                        e.target.value
                                    )
                                }
                                placeholder="Enter amount"
                            />

                            <FormInput
                                label="Payment Date"
                                type="date"
                                value={paymentForm.payment_date}
                                onChange={(e) =>
                                    setPaymentField(
                                        "payment_date",
                                        e.target.value
                                    )
                                }
                            />

                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#073f70]">
                                    Payment Method
                                </label>

                                <select
                                    value={paymentForm.payment_method}
                                    onChange={(e) =>
                                        setPaymentField(
                                            "payment_method",
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-lg border border-[#073f7020] bg-[#fffdf8] px-4 py-2.5 text-sm text-[#073f70] outline-none focus:border-[#074d86] focus:ring-1 focus:ring-[#074d86]"
                                >
                                    <option value="cash">
                                        Cash
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#073f70]">
                                    Status
                                </label>

                                <select
                                    value={paymentForm.status}
                                    onChange={(e) =>
                                        setPaymentField(
                                            "status",
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-lg border border-[#073f7020] bg-[#fffdf8] px-4 py-2.5 text-sm text-[#073f70] outline-none focus:border-[#074d86] focus:ring-1 focus:ring-[#074d86]"
                                >
                                    <option value="paid">
                                        Paid
                                    </option>

                                    <option value="pending">
                                        Pending
                                    </option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <FormButton
                                label={
                                    busy
                                        ? "Adding..."
                                        : "Add Payment"
                                }
                            />
                        </div>
                    </form>
                </div>
            )}
        </section>
    );
};


const FormInput = ({
    label,
    type = "text",
    placeholder = "",
    value,
    onChange,
    name,
    disabled = false,
}) => {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-[#073f70]">
                {label}
            </label>

            <input
                type={type}
                name={name}
                value={value ?? ""}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                className="w-full rounded-lg border border-[#073f7020] bg-[#fffdf8] px-4 py-2.5 text-sm text-[#073f70] outline-none transition placeholder:text-[#073f7060] focus:border-[#074d86] focus:ring-1 focus:ring-[#074d86] disabled:bg-gray-100 disabled:text-gray-500"
            />
        </div>
    );
};


const FormSelect = ({
    label,
    placeholder,
    options,
    name,
    value,
    onChange,
}) => {
    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-[#073f70]">
                {label}
            </label>

            <div className="relative">
                <select
                    name={name}
                    value={value ?? ""}
                    onChange={onChange}
                    className="w-full appearance-none rounded-lg border border-[#073f7020] bg-[#fffdf8] px-4 py-2.5 pr-12 text-sm text-[#073f70]"
                >
                    <option value="" disabled>
                        {placeholder}
                    </option>

                    {options.map(([optionValue, optionLabel]) => (
                        <option key={optionValue} value={optionValue}>
                            {optionLabel}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
};


const FormButton = ({ label }) => {
    return (
        <button
            type="submit"
            className="rounded-lg bg-[#074d86] px-5 py-2.5 text-sm font-medium text-[#fffdf8] transition hover:bg-[#073f70]"
        >
            {label}
        </button>
    );
};

// Section Header
const SectionHeader = ({ title, description }) => {
    return (
        <div>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#073f70]">
                {title}
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-[#073f7080]">
                {description}
            </p>

        </div>
    );
};


// Placeholder Table
const PlaceholderTable = ({ columns }) => {
    return (
        <div className="overflow-x-auto rounded-lg border border-[#073f7015]">

            <table className="w-full min-w-[700px] border-collapse">

                <thead>
                    <tr className="bg-[#f8f6ef]">

                        {columns.map((column) => (
                            <th
                                key={column}
                                className="border-b border-[#073f7015] px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#073f7080]"
                            >
                                {column}
                            </th>
                        ))}

                    </tr>
                </thead>


                <tbody>

                    <tr>
                        <td
                            colSpan={columns.length}
                            className="px-4 py-12 text-center text-sm text-[#073f7060]"
                        >
                            Data will be displayed here.
                        </td>
                    </tr>

                </tbody>

            </table>

        </div>
    );
};


const StaffAccountsSection = () => {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState({
        employeeId: "",
        username: "",
        password: ""
    });
    const [notice, setNotice] = useState(null);

    const API = "http://localhost:5002";

    const loadAccounts = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API}/admin/staff-accounts`, {
                credentials: "include"
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.message);

            setAccounts(data);
        } catch (error) {
            setNotice({ type: "error", text: error.message || "Could not load staff accounts." });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAccounts();
    }, []);

    const showNotice = (type, text) => setNotice({ type, text });

    const openCreate = (employee) => {
        setForm({
            employeeId: String(employee.employee_id),
            username: "",
            password: ""
        });
        setModal({ type: "create", employee });
    };

    const openReset = (employee) => {
        setForm({ employeeId: String(employee.employee_id), username: "", password: "" });
        setModal({ type: "reset", employee });
    };

    const openEditUsername = (employee) => {
        setForm({
            employeeId: String(employee.employee_id),
            username: employee.username || "",
            password: ""
        });
        setModal({ type: "username", employee });
    };

    const submitForm = async (event) => {
        event.preventDefault();
        setBusy(true);

        try {
            const isCreate = modal.type === "create";
            const isUsername = modal.type === "username";

            const response = await fetch(
                isCreate
                    ? `${API}/admin/staff-accounts`
                    : isUsername
                        ? `${API}/admin/staff-accounts/${form.employeeId}/username`
                        : `${API}/admin/staff-accounts/${form.employeeId}/password`,
                {
                    method: isCreate ? "POST" : "PATCH",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(
                        isCreate
                            ? {
                                employeeId: Number(form.employeeId),
                                username: form.username.trim(),
                                password: form.password
                            }
                            : isUsername
                                ? { newUsername: form.username.trim() }
                                : { newPassword: form.password }
                    )
                }
            );

            const data = await response.json();
            if (!response.ok) throw new Error(data.message);

            setModal(null);
            showNotice("success", data.message);
            await loadAccounts();
        } catch (error) {
            showNotice("error", error.message || "Operation failed.");
        } finally {
            setBusy(false);
        }
    };

    const toggleStatus = async (employee) => {
        const nextStatus = !employee.is_active;

        if (!window.confirm(
            `${nextStatus ? "Enable" : "Disable"} ${employee.first_name}'s account?`
        )) return;

        try {
            const response = await fetch(
                `${API}/admin/staff-accounts/${employee.employee_id}/status`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ is_active: nextStatus })
                }
            );

            const data = await response.json();
            if (!response.ok) throw new Error(data.message);

            showNotice("success", data.message);
            await loadAccounts();
        } catch (error) {
            showNotice("error", error.message || "Could not update account.");
        }
    };

    const roles = ["All", ...new Set(accounts.map(a => a.role))];

    const filteredAccounts = accounts.filter(account => {
        const fullName = `${account.first_name} ${account.last_name}`.toLowerCase();
        const matchesSearch =
            fullName.includes(search.toLowerCase()) ||
            (account.username || "").toLowerCase().includes(search.toLowerCase());

        return matchesSearch &&
            (roleFilter === "All" || account.role === roleFilter);
    });

    const activeCount = accounts.filter(a => a.is_active).length;
    const accountCount = accounts.filter(a => a.account_id !== null).length;
    const pendingCount = accounts.length - accountCount;

    const inputClass =
        "w-full rounded-lg border border-[#073f7020] bg-[#fffdf8] px-4 py-3 text-sm text-[#073f70] outline-none focus:border-[#074d86]";

    return (
        <section className="space-y-7">

            <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#073f7070]">
                    Administration
                </p>
                <h1 className="mt-1 text-3xl font-semibold text-[#073f70]">
                    Staff Accounts
                </h1>
                <p className="mt-2 text-sm text-[#073f7080]">
                    Manage staff login credentials and account access.
                </p>
            </div>

            {notice && (
                <div className={`rounded-lg border px-4 py-3 text-sm ${notice.type === "error"
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-green-200 bg-green-50 text-green-800"
                    }`}>
                    {notice.text}
                </div>
            )}

            {/* Summary cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                    { label: "Total Employees", value: accounts.length },
                    { label: "Active Accounts", value: activeCount },
                    { label: "Accounts Not Created", value: pendingCount }
                ].map((item) => (
                    <div key={item.label}
                        className="rounded-xl border border-[#073f7015] bg-white p-5 shadow-sm">
                        <p className="text-sm text-[#073f7080]">{item.label}</p>
                        <p className="mt-2 text-3xl font-semibold text-[#073f70]">
                            {item.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Staff list */}
            <div className="rounded-xl border border-[#073f7015] bg-white p-4 sm:p-6 shadow-sm">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-lg font-semibold text-[#073f70]">
                            Staff Directory
                        </h2>
                        <p className="mt-1 text-sm text-[#073f7070]">
                            Create and manage employee login accounts.
                        </p>
                    </div>

                    <button
                        onClick={loadAccounts}
                        className="rounded-lg border border-[#073f7020] px-4 py-2 text-sm font-medium text-[#074d86] hover:bg-[#073f7008]"
                    >
                        Refresh
                    </button>
                </div>

                {/* Search and filter */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <input
                        type="search"
                        placeholder="Search name or username..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className={inputClass}
                    />

                    <select
                        value={roleFilter}
                        onChange={e => setRoleFilter(e.target.value)}
                        className={`${inputClass} sm:max-w-52`}
                    >
                        {roles.map(role => (
                            <option key={role} value={role}>{role}</option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <p className="py-12 text-center text-sm text-[#073f7080]">
                        Loading staff accounts...
                    </p>
                ) : (
                    <div className="mt-5 overflow-x-auto">
                        <table className="w-full min-w-[750px] text-left">
                            <thead>
                                <tr className="border-b border-[#073f7015] bg-[#f8f6ef]">
                                    {["Employee", "Role", "Username", "Account Status", "Actions"].map(item => (
                                        <th key={item}
                                            className="px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#073f7080]">
                                            {item}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {filteredAccounts.map(employee => (
                                    <tr key={employee.employee_id}
                                        className="border-b border-[#073f7010] last:border-0 hover:bg-[#fffdf8]">

                                        <td className="px-4 py-4">
                                            <p className="font-medium text-[#073f70]">
                                                {employee.first_name} {employee.last_name}
                                            </p>
                                            <p className="mt-1 text-xs text-[#073f7070]">
                                                ID #{employee.employee_id}
                                            </p>
                                        </td>

                                        <td className="px-4 py-4 text-sm text-[#073f70]">
                                            {employee.role}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-[#073f70]">
                                            {employee.username || "Not assigned"}
                                        </td>

                                        <td className="px-4 py-4">
                                            {employee.account_id === null ? (
                                                <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
                                                    No account
                                                </span>
                                            ) : (
                                                <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${employee.is_active
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-red-50 text-red-700"
                                                    }`}>
                                                    {employee.is_active ? "Active" : "Disabled"}
                                                </span>
                                            )}
                                        </td>

                                        <td className="px-4 py-4">
                                            {employee.account_id === null ? (
                                                <button
                                                    onClick={() => openCreate(employee)}
                                                    className="rounded-lg bg-[#074d86] px-3 py-2 text-xs font-medium text-white hover:bg-[#073f70]"
                                                >
                                                    Create Account
                                                </button>
                                            ) : (
                                                <div className="flex flex-wrap gap-2">
                                                    <button
                                                        onClick={() => toggleStatus(employee)}
                                                        className="rounded-lg border border-[#073f7020] px-3 py-2 text-xs font-medium text-[#074d86] hover:bg-[#f8f6ef]"
                                                    >
                                                        {employee.is_active ? "Disable" : "Enable"}
                                                    </button>
                                                    <button
                                                        onClick={() => openEditUsername(employee)}
                                                        className="rounded-lg border border-[#073f7020] px-3 py-2 text-xs font-medium text-[#074d86] hover:bg-[#f8f6ef]"
                                                    >
                                                        Edit Username
                                                    </button>
                                                    <button
                                                        onClick={() => openReset(employee)}
                                                        className="rounded-lg border border-[#073f7020] px-3 py-2 text-xs font-medium text-[#074d86] hover:bg-[#f8f6ef]"
                                                    >
                                                        Reset Password
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}

                                {filteredAccounts.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="px-4 py-12 text-center text-sm text-[#073f7080]">
                                            No matching employees found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Create account / reset password modal */}
            {modal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#073f7060] p-4">
                    <div className="w-full max-w-md rounded-2xl bg-[#fffdf8] p-5 sm:p-7 shadow-xl">

                        <h2 className="text-xl font-semibold text-[#073f70]">
                            {modal.type === "create"
                                ? "Create Staff Account"
                                : modal.type === "username"
                                    ? "Edit Username"
                                    : "Reset Password"}
                        </h2>

                        <p className="mt-2 text-sm text-[#073f7080]">
                            {modal.employee.first_name} {modal.employee.last_name}
                            {" · "}{modal.employee.role}
                        </p>

                        <form onSubmit={submitForm} className="mt-6 space-y-4">

                            {(modal.type === "create" || modal.type === "username") && (
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-[#073f70]">
                                        Username
                                    </label>
                                    <input
                                        required
                                        maxLength={50}
                                        value={form.username}
                                        onChange={e => setForm({ ...form, username: e.target.value })}
                                        className={inputClass}
                                        placeholder="Enter username"
                                    />
                                </div>
                            )}
                            {modal.type !== "username" && (
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-[#073f70]">
                                        {modal.type === "create" ? "Temporary Password" : "New Password"}
                                    </label>
                                    <input
                                        required
                                        minLength={8}
                                        type="password"
                                        autoComplete="new-password"
                                        value={form.password}
                                        onChange={e => setForm({ ...form, password: e.target.value })}
                                        className={inputClass}
                                        placeholder="At least 8 characters"
                                    />
                                </div>)}

                            <div className="flex justify-end gap-3 pt-3">
                                <button
                                    type="button"
                                    onClick={() => setModal(null)}
                                    className="rounded-lg border border-[#073f7020] px-4 py-2.5 text-sm text-[#074d86]"
                                >
                                    Cancel
                                </button>
                                <button
                                    disabled={busy}
                                    type="submit"
                                    className="rounded-lg bg-[#074d86] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#073f70] disabled:opacity-50"
                                >
                                    {busy ? "Saving..." : "Confirm"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
};

// Order History Section
const OrderHistorySection = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    const getHistory = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                "http://localhost:5002/admin/order-history",
                { credentials: "include" }
            );

            if (!response.ok) {
                throw new Error("Failed to load order history.");
            }

            const data = await response.json();
            setHistory(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getHistory();
    }, []);

    const filteredHistory = history.filter((item) => {
        const employee =
            `${item.first_name || ""} ${item.last_name || ""} ${item.username || ""}`;

        return (
            String(item.order_id).includes(search) ||
            item.previous_status?.toLowerCase().includes(search.toLowerCase()) ||
            item.new_status?.toLowerCase().includes(search.toLowerCase()) ||
            employee.toLowerCase().includes(search.toLowerCase())
        );
    });

    const formatDate = (date) =>
        date ? new Date(date).toLocaleString() : "—";

    return (
        <section className="space-y-6">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-2xl font-semibold text-[#073f70]">
                        Order History
                    </h2>
                    <p className="mt-1 text-sm text-[#073f7070]">
                        Track every order status change and the employee responsible.
                    </p>
                </div>

                <button
                    onClick={getHistory}
                    className="rounded-lg border border-[#073f7020] px-4 py-2 text-sm font-medium text-[#074d86] hover:bg-[#073f700d]"
                >
                    Refresh
                </button>
            </div>

            <div className="rounded-xl border border-[#073f7015] bg-white p-4 sm:p-5 shadow-sm">

                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm text-[#073f7070]">
                            Total recorded changes
                        </p>
                        <p className="text-2xl font-semibold text-[#073f70]">
                            {history.length}
                        </p>
                    </div>

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search order, status, or employee..."
                        className="w-full rounded-lg border border-[#073f7020] px-4 py-2.5 text-sm outline-none focus:border-[#074d86] sm:max-w-sm"
                    />
                </div>

                {loading ? (
                    <p className="py-10 text-center text-sm text-[#073f7070]">
                        Loading order history...
                    </p>
                ) : error ? (
                    <p className="py-10 text-center text-sm text-red-600">
                        {error}
                    </p>
                ) : filteredHistory.length === 0 ? (
                    <p className="py-10 text-center text-sm text-[#073f7070]">
                        No order history found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[750px]">
                            <thead>
                                <tr className="border-b border-[#073f7015]">
                                    {[
                                        "Order",
                                        "Previous Status",
                                        "New Status",
                                        "Changed By",
                                        "Date & Time",
                                    ].map((heading) => (
                                        <th
                                            key={heading}
                                            className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#073f7080]"
                                        >
                                            {heading}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {filteredHistory.map((item) => (
                                    <tr
                                        key={item.history_id}
                                        className="border-b border-[#073f7010] hover:bg-[#fffdf8]"
                                    >
                                        <td className="px-4 py-4 text-sm font-semibold">
                                            #{item.order_id}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-[#073f7080]">
                                            {item.previous_status || "—"}
                                        </td>

                                        <td className="px-4 py-4">
                                            <span className="rounded-full bg-[#eaf2f8] px-3 py-1 text-xs font-medium text-[#074d86]">
                                                {item.new_status}
                                            </span>
                                        </td>

                                        <td className="px-4 py-4 text-sm">
                                            {item.first_name
                                                ? `${item.first_name} ${item.last_name}`
                                                : item.username || "Unknown"}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-[#073f7070]">
                                            {formatDate(item.changed_at)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </section>
    );
};


export default AdminPanel;