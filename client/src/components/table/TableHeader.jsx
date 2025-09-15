import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus } from "lucide-react";
import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";

export const TableHeader = ({
  title,
  subtitle,
  searchQuery,
  searchPlaceholder,
  onSearchChange,
  onAddNew,
  additionalActions,
  renderCustomActions,
  children,
  showSearch = true,
}) => {
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const previousSearchRef = useRef(searchQuery);

  useEffect(() => {
    if (searchQuery !== previousSearchRef.current) {
      setLocalSearch(searchQuery);
      previousSearchRef.current = searchQuery;
    }
  }, [searchQuery]);

  useEffect(() => {
    if (localSearch.length > 0 && localSearch.length < 3) return;
    if (localSearch === previousSearchRef.current) return;

    const timer = setTimeout(() => {
      onSearchChange?.(localSearch);
      previousSearchRef.current = localSearch;
    }, 500);

    return () => clearTimeout(timer);
  }, [localSearch, onSearchChange]);

  return (
    <div className="space-y-4 mb-6">
      {/* Title and Subtitle */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-primary truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {/* Buttons, Search Bar, and Children */}
        <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
          {/* Search Bar */}
          {showSearch && (
            <div className="relative w-full sm:w-auto min-w-auto md:min-w-[360px] shadow-md">
              <div className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Search className="h-4 w-4" />
              </div>
              <Input
                type="search"
                placeholder={searchPlaceholder || "Search..."}
                className="pl-8 w-full bg-background h-10"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                maxLength={50}
              />
            </div>
          )}
          {onAddNew && (
            <Button onClick={onAddNew} className="w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add New
            </Button>
          )}
          {additionalActions?.map((action, index) => (
            <Button
              key={index}
              onClick={action.onClick}
              disabled={action.disabled}
              className="w-full sm:w-auto"
            >
              {action.icon && <span className="mr-2">{action.icon}</span>}
              {action.label}
            </Button>
          ))}
          {renderCustomActions && renderCustomActions()}
          {children}
        </div>
      </div>
    </div>
  );
};

TableHeader.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  searchQuery: PropTypes.string,
  searchPlaceholder: PropTypes.string,
  onSearchChange: PropTypes.func,
  onAddNew: PropTypes.func,
  additionalActions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      onClick: PropTypes.func.isRequired,
      variant: PropTypes.string,
      icon: PropTypes.node,
      disabled: PropTypes.bool,
    })
  ),
  renderCustomActions: PropTypes.func,
  children: PropTypes.node,
  showSearch: PropTypes.bool,
};
