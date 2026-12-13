/** @jsxImportSource preact */
import { h } from 'preact';
import { useState, useMemo } from 'preact/hooks';
import SearchBox from './SearchBox';
import styles from './DataListing.module.css';
import { matchesContent, metadataLabel, type ContentData } from '../../utils/content-data';

export type DataItem = ContentData;

export interface DataListingProps {
  data: DataItem[];
  emptyMessage: string;
  detailEmptyMessage: string;
  detailPath: string;
  detailButtonLabel: string;
}

type SortDirection = 'asc' | 'desc';
type SortField = 'id' | 'name';
const columns: { key: SortField; label: string }[] = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
];

export default function DataListing({
  data,
  emptyMessage,
  detailEmptyMessage,
  detailPath,
  detailButtonLabel
}: DataListingProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('id');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [selectedItem, setSelectedItem] = useState<DataItem | null>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedData = useMemo(() => {
    let result = data;

    // Apply search filter - search across all fields
    if (searchQuery.trim()) {
      result = result.filter(item => matchesContent(item, searchQuery));
    }

    // Apply sorting
    result = [...result].sort((a, b) => {
      const aValue = a[sortField].toLowerCase();
      const bValue = b[sortField].toLowerCase();
      const comparison = aValue.localeCompare(bValue);
      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [data, searchQuery, sortField, sortDirection]);

  const getSortIndicator = (field: string) => {
    if (sortField !== field) return ' ↕';
    return sortDirection === 'asc' ? ' ▲' : ' ▼';
  };

  const handleKeyDown = (e: KeyboardEvent, field: SortField) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSort(field);
    }
  };

  return (
    <div style="width: 100%;">
      <SearchBox 
        onSearch={setSearchQuery}
      />
      
      <div class={styles.listingContainer}>
        <div class={styles.tableWrapper}>
          <table class={styles.listingTable}>
            <thead>
              <tr>
                {columns.map(column => (
                  <th 
                    key={column.key}
                    style="cursor: pointer;"
                    onClick={() => handleSort(column.key)}
                    onKeyDown={(e) => handleKeyDown(e, column.key)}
                    role="button"
                    tabIndex={0}
                  >
                    {column.label}{getSortIndicator(column.key)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedData.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style="text-align: center; padding: 20px;">
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                filteredAndSortedData.map(item => (
                  <tr 
                    key={item.id}
                    class={selectedItem?.id === item.id ? styles.highlighted : ''}
                    onClick={() => setSelectedItem(item)}
                    style="cursor: pointer;"
                  >
                    {columns.map(column => (
                      <td 
                        key={column.key}
                      >
                        {item[column.key]}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        <div class={styles.detailPanel}>
          {selectedItem ? (
            <>
              <div class="sunken-panel">
                <table>
                  <tbody>
                    <tr>
                      <td><strong>ID:</strong></td>
                      <td>{selectedItem.id}</td>
                    </tr>
                    <tr>
                      <td><strong>Name:</strong></td>
                      <td>{selectedItem.name}</td>
                    </tr>
                    {Object.entries(selectedItem.metadata).map(([key, value]) => (
                      <tr key={key}>
                        <td><strong>{metadataLabel(key)}:</strong></td>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div class={styles.detailActions}>
                <a href={`${detailPath}/${selectedItem.id.toUpperCase()}`}>
                  <button>{detailButtonLabel}</button>
                </a>
              </div>
            </>
          ) : (
            <div class={styles.detailEmpty}>
              <p>{detailEmptyMessage}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
