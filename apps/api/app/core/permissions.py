"""Tenant-aware authorization.

Every tenant-owned database query must be scoped using the authenticated
user's tenant_id. Never trust a tenant_id supplied only by the client.
"""
