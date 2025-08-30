"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { initialUploads } from "./uploadData";
import { UploadDoc } from "./types";
import UploadRow from "./UploadRow";

export default function MyUploads() {
  const [search, setSearch] = useState("");
  const [uploads] = useState<UploadDoc[]>(initialUploads);

  const filtered = uploads.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Card className="w-full border-2 border-blue-400 bg-gradient-to-br from-purple-100 via-blue-50 to-pink-100 rounded-2xl shadow-lg">
      <CardContent className="p-4 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-2">
          <h2 className="text-base md:text-lg font-bold text-purple-700 drop-shadow">
            My Uploads
          </h2>
          <Button
            variant="outline"
            className="text-xs md:text-sm border-purple-400 text-purple-700 bg-purple-50 hover:bg-purple-100"
          >
            Filters
          </Button>
        </div>

        {/* Search */}
        <Input
          placeholder="Search here..."
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearch(e.target.value)
          }
          className="mb-4 border-blue-300 bg-blue-50 text-blue-700 placeholder-blue-400 focus:ring-2 focus:ring-purple-300 text-xs md:text-sm"
        />

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs md:text-sm">
            <thead>
              <tr className="text-left text-purple-600 border-b border-purple-200 bg-purple-50">
                <th className="py-2 px-2">Document Name</th>
                <th className="py-2 px-2">Document Type</th>
                <th className="py-2 px-2">AI App Inclusion</th>
                <th className="py-2 px-2">Dashboard Inclusion</th>
                <th className="py-2 px-2">Stage Access</th>
                <th className="py-2 px-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((doc, idx) => (
                <UploadRow key={idx} doc={doc} />
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
