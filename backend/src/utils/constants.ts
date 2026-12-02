export const UserRolesEnum = {
  BUYER: "buyer",
  SELLER: "seller",
  ADMIN: "admin",
  MANAGER: "manager",
} as const;

export type UserRole = (typeof UserRolesEnum)[keyof typeof UserRolesEnum];

export const AvailableUserRoles = Object.values(UserRolesEnum);

export const AccountStatusEnum = {
  ACTIVE: "active",
  TERMINATED: "terminated",
} as const;

export type AccountStatus =
  (typeof AccountStatusEnum)[keyof typeof AccountStatusEnum];

export const AvailableAccountStatus = Object.values(AccountStatusEnum);
