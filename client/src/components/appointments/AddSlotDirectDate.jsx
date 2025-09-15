import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import PropTypes from "prop-types";
import toast from "react-hot-toast";
import { CalendarPlus, Clock } from "lucide-react";

export const AddSlotDirectDate = ({
  selectedClinic,
  setClinicSchedule,
  modalAddSlot,
  setModalAddSlot,
  selectedDate,
  fetchScheduleById,
  addNewClinicSchedule,
}) => {
  const [time, setTime] = useState();
  const [isLoading, setIsLoading] = useState(false);

  async function formatLocalDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}T${time}`;
  }

  const handleSave = async (e) => {
    e.preventDefault();

    if (!time) {
      alert("time canot be empty");
      return;
    }

    if (!selectedDate) {
      alert("Please select a date first");
      return false;
    }

    if (!selectedClinic?.clinicid) {
      alert("Please select a clinic first");
      return false;
    }

    setIsLoading(true);
    try {
      const formatedDate = await formatLocalDate(selectedDate);
      const newSchedule = [
        { datetime: formatedDate, slot: selectedClinic.maxslot },
      ];
      await addNewClinicSchedule(selectedClinic.clinicid, newSchedule);
      const schedule = await fetchScheduleById(selectedClinic.clinicid);

      toast.success("Schedule slot created successfully!");
      setModalAddSlot(false);
      setClinicSchedule(schedule);
      setTime("");
    } catch (error) {
      console.error("Error creating schedule:", error);
      toast.error("Failed to create schedule slot");
    } finally {
      setIsLoading(false);
    }
  };

  const handleModalClose = (open) => {
    if (!isLoading) {
      setModalAddSlot(open);
      if (!open) {
        setTime("");
      }
    }
  };

  return (
    <Dialog open={modalAddSlot} onOpenChange={handleModalClose}>
      <form>
        <DialogTrigger asChild></DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg text-primary">
              New Schedule Slot - {selectedClinic?.name && selectedClinic.name}
            </DialogTitle>
            <DialogDescription className="space-y-2">
              {selectedClinic?.maxslot && (
                <div className="flex items-center gap-2 text-sm">
                  <span>
                    Available slots: <strong>{selectedClinic.maxslot}</strong>
                  </span>
                </div>
              )}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Date Display */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <CalendarPlus className="w-4 h-4" />
                  Schedule Date
                </Label>
                <div className="p-3 bg-gray-50 rounded-md border">
                  <p className="text-sm font-medium text-primary">
                    {selectedDate?.toDateString()}
                  </p>
                </div>
              </div>

              {/* Time Input */}
              <div className="space-y-2">
                <Label
                  htmlFor="time-input"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  <Clock className="w-4 h-4" />
                  Select Time
                </Label>
                <Input
                  id="date-time"
                  name="datetime"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full h-12"
                  disabled={isLoading}
                  required
                />
              </div>
            </div>
            {selectedClinic?.defaultduration && (
              <div className="p-3 bg-blue-50 rounded-md border border-blue-200">
                <p className="text-xs text-blue-700">
                  <strong>Default Duration:</strong>{" "}
                  {selectedClinic.defaultduration} minutes per appointment
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" onClick={handleSave}>
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
};
AddSlotDirectDate.propTypes = {
  selectedClinic: PropTypes.object.isRequired,
  setClinicSchedule: PropTypes.func.isRequired,
  modalAddSlot: PropTypes.bool,
  setModalAddSlot: PropTypes.func.isRequired,

  selectedDate: PropTypes.object,
  fetchScheduleById: PropTypes.func.isRequired,
  addNewClinicSchedule: PropTypes.func.isRequired,
};
