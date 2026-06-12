"use client";

import { ROLES } from "@/access-control/roles";
import ClientDashboard from "@/components/dashboard/client";
import ProjectManagerDashboard from "@/components/dashboard/projectmanager";
import SuperDashboard from "@/components/dashboard/super";
import UserDashboard from "@/components/dashboard/user";
import { useUserInfo } from "@/shared/hooks/userInfo/useUserInfo";
import { useRoleContext } from "@/shared/layouts-components/contextapi";
import Pageheader from "@/shared/layouts-components/page-header/pageheader";

const Dashboard = () => {
  const { roles, isLoaded, isSuperAdmin, isClientAdmin, isProjectManager } = useUserInfo();
  const { selectedRole, setRole } = useRoleContext();

  // Loading state
  if (!isLoaded) {
    return <div className="text-center p-4">Loading...</div>;
  }

  // Available roles (exclude SUPER)
  const availableRoles = roles?.filter(role => role !== ROLES.SUPER) || [];

  // Dashboard type logic
  const getDashboardType = () => {
    if (!roles || roles.length === 0) return null;
    if (selectedRole && !isSuperAdmin && availableRoles.includes(selectedRole)) return selectedRole;
    if (isSuperAdmin) return ROLES.SUPER;
    if (isClientAdmin) return ROLES.CLIENT_ADMIN;
    if (isProjectManager) return ROLES.CLIENT_PROJECT_MANAGER;
    return ROLES.CLIENT_USER;
  };

  const dashboardType = getDashboardType();

  // selectedValue — validate karo ki role exist karta hai
  const selectedValue = (selectedRole && availableRoles.includes(selectedRole))
    ? selectedRole
    : dashboardType || "";

  const renderDashboard = () => {
    switch (dashboardType) {
      case ROLES.SUPER: return <SuperDashboard />;
      case ROLES.CLIENT_ADMIN: return <ClientDashboard />;
      case ROLES.CLIENT_USER: return <UserDashboard />;
      case ROLES.CLIENT_PROJECT_MANAGER: return <ProjectManagerDashboard />;
      default: return <div className="text-center p-4">No Dashboard Found</div>;
    }
  };

  return (
    <>
      <Pageheader title="Home" currentpage="Dashboard" activepage="Dashboard" />
      {!isSuperAdmin && availableRoles.length > 1 && (
        <div className="mb-4">
          <label htmlFor="roleSelect" className="form-label">Select Role:</label>
          <select
            id="roleSelect"
            className="form-select"
            onChange={(e) => setRole(e.target.value)}
            value={selectedValue}
          >
            {availableRoles.map((role) => (
              <option key={role} value={role}>
                {role === ROLES.CLIENT_ADMIN ? "Client Admin"
                  : role === ROLES.CLIENT_USER ? "Client User"
                    : role}
              </option>
            ))}
          </select>
        </div>
      )}
      {renderDashboard()}
    </>
  );
};

export default Dashboard;