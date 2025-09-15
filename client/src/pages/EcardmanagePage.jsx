import { useEffect, useState, useRef } from "react";
import { IdCard, Search, CalendarArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useContacts } from "@/hooks/useContacts";

import { useEcards } from "@/hooks/useEcards";

import { TableData } from "@/components/table";

import { Badge } from "@/components/common/Badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const EcardmanagePage = () => {
  const navigate = useNavigate();
  const typingTimeoutRef = useRef(null);
  const [selectedRows, setSelectedRows] = useState(new Set());
  const hasFetchedData = useRef(false);
  const [modalIssued, setModalIssued] = useState(false);
  const [modalExtend, setModalExtend] = useState(false);

  const { updateEcardContact, ecardExtend } = useEcards();

  const {
    contacts,
    loading,
    pagination,
    contactUpdate,
    fetchContacts,
    onPageChange,
    onPageSizeChange,
    onSearch,
    onFilterChange,
    setParams,
  } = useContacts();

  useEffect(() => {
    if (hasFetchedData.current) return;
    hasFetchedData.current = true;
    setParams({
      limit: 5,
      status: "graduated",
    });
    const loadData = async () => {
      const [contactsResult] = await Promise.all([
        fetchContacts({
          page: 1,
          limit: 5,
          status: "graduated",
        }),
      ]);

      if (!contactsResult?.success) {
        toast.error(contactsResult?.error);
      }
    };

    loadData();
  }, [fetchContacts, setParams]);

  const handleSelectAll = () => {
    const newSelected =
      selectedRows.size === contacts.length
        ? new Set()
        : new Set(contacts.map((item) => item.contactid));
    setSelectedRows(newSelected);
  };

  const handleSelectRow = (id) => {
    const item = contacts.find((c) => c.contactid === id);
    if (!item) return;

    const newSelected = new Set(selectedRows);

    const selectedTypes = Array.from(selectedRows).map((selId) => {
      const selItem = contacts.find((c) => c.contactid === selId);
      return selItem?.cardno === "N/A" ? "NA" : "VALID";
    });
    const currentType = item.cardno === "N/A" ? "NA" : "VALID";

    if (
      selectedRows.size > 0 &&
      !selectedTypes.every((t) => t === currentType)
    ) {
      toast.error("Cannot mix E-Card and non E-Card");
      return;
    }

    newSelected.has(id) ? newSelected.delete(id) : newSelected.add(id);
    setSelectedRows(newSelected);
  };

  const handleIssuedEcard = async (data) => {
    const response = await updateEcardContact(data);
    await contactUpdate(response.data);
    if (!response.error) {
      toast.success("E-Card Issued");
    }
    setModalIssued(false);
    await onFilterChange({ status: "graduated" });
  };

  const handleExtendEcard = async (data) => {
    const response = await ecardExtend(data);
    const response2 = await contactUpdate(response.data);

    if (!response.error && !response2.error) {
      toast.success("E-Card Issued");
    }
    await onFilterChange({ status: "graduated" });
    setModalIssued(false);
  };

  const handleSearch = (e) => {
    const search = e.target.value;
    const words = search.length;

    if (words >= 3 || words === 0) {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      typingTimeoutRef.current = setTimeout(() => {
        onSearch(search);
      }, 1000);
    }
  };

  const columns = [
    {
      key: "contact",
      header: "User Graduated",
      width: "min-w-[280px]",
      cellClassName: "flex justify-center",
      render: (row) => (
        <p className=' flex flex-col text-center '>
          {" "}
          <span
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/${row.contactid}`);
            }}
            className='hover:underline font-semibold'>
            {row.name}
          </span>
          <span className='font-light text-sm'>{row.emailaddress}</span>
        </p>
      ),
    },

    {
      key: "NRIC",
      header: "NRIC",
      cellClassName: "min-w-[180px] text-center",
      render: (row) => row.nric || "N/A",
    },
    {
      key: "Ecard",
      header: "E-card",
      cellClassName: "min-w-[180px] text-center",
      render: (row) =>
        row.cardno.length >= 7 ? (
          <div>
            <Badge variant='outline'> {row.cardno} </Badge>
            <br />
            <p className='text-gray-800'>
              {"Exp : " +
                new Date(row.expires).toLocaleDateString("id-ID", {
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                })}
            </p>
          </div>
        ) : (
          <Badge variant='destructive'>Card Not Created</Badge>
        ),
    },

    {
      key: "subsidy",
      header: "Amount of subsidy",
      cellClassName: "min-w-[180px] text-center font-semibold",
      render: (row) => (row.subsidy ? `$${row.subsidy}` : "N/A"),
    },
  ];
  const isExtendableIssued =
    selectedRows.size > 0 &&
    Array.from(selectedRows).every((id) => {
      const item = contacts.find((c) => c.contactid === id);
      return item && item.cardno !== "N/A";
    });

  console.log("con", contacts);
  return (
    <div className='min-h-screen'>
      <div className='mx-auto p-4 md:p-8'>
        <div className='space-y-4 mb-6'>
          {/* Title and Subtitle */}
          <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4'>
            <div className='flex-1 min-w-0'>
              <div className='flex gap-1 ite'>
                <h1 className='text-2xl md:text-3xl font-bold tracking-tight text-primary truncate p-1'>
                  E-Card Manage
                </h1>{" "}
              </div>

              <p className='text-sm text-muted-foreground'>
                Make an E-Card for{" "}
                <span className='font-bold'>Graduated Only</span>
              </p>
            </div>
            {/* Buttons, Search Bar, and Children */}{" "}
            <div className='flex items-center gap-2 flex-shrink-0'>
              {" "}
              <div className='relative w-full sm:w-auto min-w-auto md:min-w-[360px] shadow-md'>
                <div className='absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground'>
                  <Search className='h-4 w-4' />
                </div>

                <Input
                  type='search'
                  placeholder={"Search..."}
                  className='pl-8 w-full bg-background h-10'
                  maxLength={50}
                  onChange={handleSearch}
                />
              </div>
              <Select
                onValueChange={(value) =>
                  onFilterChange({ status: "graduated", cardStatus: value })
                }>
                <SelectTrigger className='w-1/3 h-full outline-none focus:outline-none focus:ring-0'>
                  <SelectValue placeholder='Filter' value={5} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value='card'>E-Card</SelectItem>
                    <SelectItem value='nocard'>No E-Card</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {!isExtendableIssued || selectedRows.size === 0 ? (
                <Button
                  variant='secondary'
                  className='text-gray-500'
                  onClick={() => toast.error("No Contact Selected")}>
                  Extend Card 30 Day <CalendarArrowUp />
                </Button>
              ) : (
                <Button
                  onClick={() => setModalExtend(true)}
                  className='bg-orange-700 hover:bg-orange-500'>
                  Extend Card 30 Day <CalendarArrowUp />
                </Button>
              )}{" "}
              {isExtendableIssued || selectedRows.size === 0 ? (
                <Button
                  variant='secondary'
                  className='text-gray-500'
                  onClick={() => toast.error("No Contact Selected")}>
                  Issue E-Card <IdCard />
                </Button>
              ) : (
                <Button onClick={() => setModalIssued(true)}>
                  Issue E-Card <IdCard />
                </Button>
              )}
            </div>
          </div>
        </div>

        <TableData
          columns={columns}
          data={contacts}
          pagination={pagination}
          loading={loading}
          selectedRows={selectedRows}
          onSelectRow={handleSelectRow}
          onSelectAll={handleSelectAll}
          onPageChange={async (page) => {
            await onPageChange(page);
          }}
          onRowsPerPageChange={async (limit) => {
            await onPageSizeChange(limit);
          }}
          idField='contactid'
          emptyMessage='No contacts found'
        />
      </div>
      {modalIssued && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40'
          onClick={() => setModalIssued(false)}>
          <div className='bg-white rounded-2xl shadow-lg max-w-md w-full p-6'>
            <div>
              <p className='font-semibold'>Confirm Issued E-Card ?</p>
            </div>
            <div className='flex justify-end gap-1'>
              <Button
                variant='destructive'
                onClick={() => setModalIssued(false)}>
                Cancel
              </Button>
              <Button onClick={() => handleIssuedEcard(selectedRows)}>
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}{" "}
      {modalExtend && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40'
          onClick={() => setModalExtend(false)}>
          <div className='bg-white rounded-2xl shadow-lg max-w-md w-full p-6'>
            <div>
              <p className='font-semibold'>Confirm Extend ?</p>
            </div>
            <div className='flex justify-end gap-1'>
              <Button
                variant='destructive'
                onClick={() => setModalExtend(false)}>
                Cancel
              </Button>
              <Button onClick={() => handleExtendEcard(selectedRows)}>
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EcardmanagePage;
