
import { createContext, useContext, useEffect, useState } from "react";

const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {

    const [employees, setEmployees] = useState([]);
    const [roles, setRoles] = useState([]);

    const [loadingEmployees, setLoadingEmployees] = useState(false);
    const [loadingRoles, setLoadingRoles] = useState(false);

    const [error, setError] = useState(null);


    // --------------------------------
    // Get Employees
    // --------------------------------

    const getEmployees = async () => {
        try {
            setLoadingEmployees(true);
            setError(null);

            const response = await fetch(
                "http://localhost:5002/getEmployee",
                {
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch employees");
            }

            const data = await response.json();

            setEmployees(data);

        } catch (error) {
            console.error(error);
            setError("Failed to fetch employees");

        } finally {
            setLoadingEmployees(false);
        }
    };


    // --------------------------------
    // Get Roles
    // --------------------------------

    const getRoles = async () => {
        try {
            setLoadingRoles(true);
            setError(null);

            const response = await fetch(
                "http://localhost:5002/getRoles",
                {
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch roles");
            }

            const data = await response.json();

            setRoles(data);

        } catch (error) {
            console.error(error);
            setError("Failed to fetch roles");

        } finally {
            setLoadingRoles(false);
        }
    };


    // --------------------------------
    // Add Employee
    // --------------------------------

    const addEmployee = async (employeeData) => {
        try {
            setError(null);

            const response = await fetch(
                "http://localhost:5002/addEmployee",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(employeeData),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to add employee");
            }

            const newEmployee = await response.json();

            setEmployees((previousEmployees) => [
                ...previousEmployees,
                newEmployee,
            ]);

            return newEmployee;

        } catch (error) {
            console.error(error);
            setError("Failed to add employee");

            throw error;
        }
    };


    // --------------------------------
    // Edit Employee
    // --------------------------------

    const editEmployee = async (id, employeeData) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/editEmployee/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(employeeData),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to edit employee");
            }

            const updatedEmployee = await response.json();

            setEmployees((previousEmployees) =>
                previousEmployees.map((employee) =>
                    employee.id === id
                        ? updatedEmployee
                        : employee
                )
            );

            return updatedEmployee;

        } catch (error) {
            console.error(error);
            setError("Failed to edit employee");

            throw error;
        }
    };


    // --------------------------------
    // Delete Employee
    // --------------------------------

    const deleteEmployee = async (id) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/deleteEmployee/${id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete employee");
            }

            await response.json();

            setEmployees((previousEmployees) =>
                previousEmployees.filter(
                    (employee) => employee.id !== id
                )
            );

        } catch (error) {
            console.error(error);
            setError("Failed to delete employee");

            throw error;
        }
    };


    // --------------------------------
    // Add Role
    // --------------------------------

    const addRole = async (roleData) => {
        try {
            setError(null);

            const response = await fetch(
                "http://localhost:5002/addRole",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(roleData),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to add role");
            }

            const newRole = await response.json();

            setRoles((previousRoles) => [
                ...previousRoles,
                newRole,
            ]);

            return newRole;

        } catch (error) {
            console.error(error);
            setError("Failed to add role");

            throw error;
        }
    };


    // --------------------------------
    // Edit Role
    // --------------------------------

    const editRole = async (id, roleData) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/editRole/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(roleData),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to edit role");
            }

            const updatedRole = await response.json();

            setRoles((previousRoles) =>
                previousRoles.map((role) =>
                    role.id === id
                        ? updatedRole
                        : role
                )
            );

            return updatedRole;

        } catch (error) {
            console.error(error);
            setError("Failed to edit role");

            throw error;
        }
    };


    // --------------------------------
    // Delete Role
    // --------------------------------

    const deleteRole = async (id) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/deleteRole/${id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete role");
            }

            await response.json();

            setRoles((previousRoles) =>
                previousRoles.filter(
                    (role) => role.id !== id
                )
            );

        } catch (error) {
            console.error(error);
            setError("Failed to delete role");

            throw error;
        }
    };


    // --------------------------------
    // Fetch initial data
    // --------------------------------

    useEffect(() => {
        getEmployees();
        getRoles();
    }, []);


    return (
        <EmployeeContext.Provider
            value={{
                employees,
                roles,

                loadingEmployees,
                loadingRoles,

                error,

                getEmployees,
                getRoles,

                addEmployee,
                editEmployee,
                deleteEmployee,

                addRole,
                editRole,
                deleteRole,
            }}
        >
            {children}
        </EmployeeContext.Provider>
    );
};


// --------------------------------
// Custom Hook
// --------------------------------

export const useEmployee = () => {
    const context = useContext(EmployeeContext);

    if (!context) {
        throw new Error(
            "useEmployee must be used inside EmployeeProvider"
        );
    }

    return context;
};
