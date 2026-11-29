import type { Metadata } from 'next';

import {
  InviteAdminForm,
  RemoveAdminButton,
  RevokeInviteButton,
} from '@/components/admin/team-forms';
import { requireAdmin } from '@/lib/auth/session';
import { listAdmins, listPendingInvites } from '@/lib/auth/team-queries';
import { formatDate } from '@/utils/text';

export const metadata: Metadata = { title: 'Admins' };

const headCellClassName = 'px-5 py-3';
const cellClassName = 'px-5 py-4 text-body-medium text-muted';

export default async function AdminsPage() {
  const currentAdmin = await requireAdmin();
  const [admins, invites] = await Promise.all([listAdmins(), listPendingInvites()]);
  const canRemove = admins.length > 1;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-headline-medium text-heading">Admins</h1>
        <p className="mt-1 text-body-medium text-muted">
          People who can write and publish on the blog. Only invited people can join.
        </p>
      </div>

      <section aria-labelledby="invite-heading" className="rounded-card bg-surface p-6 shadow-card">
        <h2 id="invite-heading" className="text-title-large text-heading">
          Invite an admin
        </h2>
        <p className="mb-5 mt-1 text-body-medium text-muted">
          They get an email with a link to create their account and choose a password. The link
          works once and expires in 7 days.
        </p>
        <InviteAdminForm />
      </section>

      {invites.length > 0 ? (
        <section aria-labelledby="pending-heading">
          <h2 id="pending-heading" className="text-title-large text-heading">
            Pending invitations
          </h2>
          <div className="mt-4 overflow-x-auto rounded-card bg-surface shadow-card">
            <table className="w-full text-left">
              <thead className="border-b border-border text-label-large text-muted">
                <tr>
                  <th scope="col" className={headCellClassName}>
                    Email
                  </th>
                  <th scope="col" className={`${headCellClassName} hidden md:table-cell`}>
                    Invited by
                  </th>
                  <th scope="col" className={`${headCellClassName} hidden md:table-cell`}>
                    Expires
                  </th>
                  <th scope="col" className={headCellClassName}>
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {invites.map((invite) => (
                  <tr key={invite.tokenHash} className="border-b border-border last:border-0">
                    <th scope="row" className="px-5 py-4 text-body-large font-medium text-heading">
                      {invite.email}
                    </th>
                    <td className={`${cellClassName} hidden md:table-cell`}>
                      {invite.invitedByName ?? '—'}
                    </td>
                    <td className={`${cellClassName} hidden md:table-cell`}>
                      {formatDate(invite.expiresAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <RevokeInviteButton tokenHash={invite.tokenHash} email={invite.email} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="admins-heading">
        <h2 id="admins-heading" className="text-title-large text-heading">
          Current admins
        </h2>
        <div className="mt-4 overflow-x-auto rounded-card bg-surface shadow-card">
          <table className="w-full text-left">
            <thead className="border-b border-border text-label-large text-muted">
              <tr>
                <th scope="col" className={headCellClassName}>
                  Name
                </th>
                <th scope="col" className={`${headCellClassName} hidden md:table-cell`}>
                  Joined
                </th>
                <th scope="col" className={headCellClassName}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin) => (
                <tr key={admin.id} className="border-b border-border last:border-0">
                  <th scope="row" className="px-5 py-4 font-normal">
                    <span className="block text-body-large font-medium text-heading">
                      {admin.name}
                      {admin.id === currentAdmin.id ? (
                        <span className="ml-2 text-body-small text-muted">(you)</span>
                      ) : null}
                    </span>
                    <span className="block text-body-small text-muted">{admin.email}</span>
                  </th>
                  <td className={`${cellClassName} hidden md:table-cell`}>
                    {formatDate(admin.createdAt)}
                  </td>
                  <td className="px-5 py-4 text-right">
                    {canRemove && admin.id !== currentAdmin.id ? (
                      <RemoveAdminButton id={admin.id} name={admin.name} />
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
