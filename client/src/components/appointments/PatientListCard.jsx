import { useDraggable } from "@dnd-kit/core";
import { CircleUser, GraduationCap, Stethoscope } from "lucide-react";
import PropTypes from "prop-types";

export const PatientListCard = ({ contact }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: contact.contactid,
      data: contact,
    });

  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
        zIndex: 9999,
      }
    : undefined;

  return (
    <li
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className='z-10 overflow-hidden'>
      {isDragging ? (
        <div className='w-full flex justify-center'>
          <CircleUser className='bg-primary p-1 w-8 h-8 sm:w-10 sm:h-10 text-white rounded-lg' />
        </div>
      ) : (
        <div className='flex items-center gap-2 sm:gap-4 p-2 sm:p-3 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200'>
          <div className='relative flex-shrink-0'>
            <CircleUser className='bg-primary w-10 h-10 sm:w-12 sm:h-12 p-2 text-white rounded-full' />
            {contact.status == "graduated" ? (
              <GraduationCap className='absolute bottom-0 right-0 w-3 h-3 sm:w-4 sm:h-4 text-primary bg-white rounded-full p-0.5 shadow' />
            ) : (
              <Stethoscope className='absolute bottom-0 right-0 w-3 h-3 sm:w-4 sm:h-4 text-primary bg-white rounded-full p-0.5 shadow' />
            )}
          </div>

          <div className='flex flex-col space-y-0.5 sm:space-y-1 min-w-0 flex-1'>
            <div className='flex flex-col sm:flex-row sm:gap-2 sm:items-center'>
              <span className='text-gray-900 font-semibold text-sm sm:text-base truncate'>
                {contact.name}
              </span>
              {contact.course && (
                <span className='text-gray-500 text-xs truncate'>
                  {contact.course}
                </span>
              )}
            </div>

            {contact.emailaddress && (
              <span className='text-gray-600 text-xs sm:text-sm truncate'>
                {contact.emailaddress}
              </span>
            )}

            {contact.phonenumber && (
              <span className='text-gray-600 text-xs sm:text-sm'>
                {contact.phonenumber}
              </span>
            )}
          </div>
        </div>
      )}
    </li>
  );
};

PatientListCard.propTypes = {
  contact: PropTypes.shape({
    contactid: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
      .isRequired,
    name: PropTypes.string.isRequired,
    status: PropTypes.string,
    course: PropTypes.string,
    emailaddress: PropTypes.string,
    phonenumber: PropTypes.string,
  }).isRequired,
};
