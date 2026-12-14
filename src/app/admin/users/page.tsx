"use client";

import * as React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmptyState, FixtureBanner } from "@/components/ui/state-panels";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FIXTURE_ADMIN_USERS } from "@/lib/fixtures/learntrack-fixtures";

export default function AdminUsersPage() {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("ALL");

  const filteredUsers = FIXTURE_ADMIN_USERS.filter((user) => {
    if (statusFilter !== "ALL" && user.status !== statusFilter) {
      return false;
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return user.name.toLowerCase().includes(q) || user.email.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <FixtureBanner label="Admin user directory uses temporary UI fixtures." />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Users &amp; Progress</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Inspect user accounts, roles, account standing, and learning progress.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <CardTitle>User Directory</CardTitle>
            <CardDescription>{filteredUsers.length} matching accounts</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative w-60">
              <Search className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <Input
                aria-label="Search users"
                placeholder="Search name or email..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="pl-9"
              />
            </div>

            <Select
              value={statusFilter}
              onValueChange={(value) => {
                if (value) setStatusFilter(value);
              }}
            >
              <SelectTrigger aria-label="Filter by account status" className="w-36">
                <SelectValue>
                  {statusFilter === "ALL"
                    ? "All statuses"
                    : statusFilter === "ACTIVE"
                      ? "Active"
                      : "Suspended"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All statuses</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="SUSPENDED">Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          {filteredUsers.length === 0 ? (
            <EmptyState
              title="No users match your filter"
              description="Clear the search input or status filter to view all accounts."
              actionLabel="Reset filters"
              onAction={() => {
                setSearch("");
                setStatusFilter("ALL");
              }}
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Learner</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden md:table-cell">Playlists</TableHead>
                  <TableHead>Hours</TableHead>
                  <TableHead className="hidden sm:table-cell">Streak</TableHead>
                  <TableHead className="hidden lg:table-cell">Last Active</TableHead>
                  <TableHead className="text-right">Inspect</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="max-w-52 whitespace-normal">
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.role === "ADMIN" ? "default" : "outline"}>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          user.status === "ACTIVE"
                            ? "bg-success/15 text-success hover:bg-success/15"
                            : "bg-destructive/15 text-destructive hover:bg-destructive/15"
                        }
                      >
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden font-mono text-xs md:table-cell">
                      {user.playlistsCount}
                    </TableCell>
                    <TableCell className="font-mono text-xs">{user.totalStudyHours}h</TableCell>
                    <TableCell className="hidden font-mono text-xs sm:table-cell">
                      {user.currentStreak}d
                    </TableCell>
                    <TableCell className="hidden text-xs text-muted-foreground lg:table-cell">
                      {user.lastActiveAt}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/admin/users/${user.id}`}>
                        <Button variant="outline" size="xs">
                          Details
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
