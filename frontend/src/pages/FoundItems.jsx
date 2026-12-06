import ItemsListPage from '../components/ItemsListPage.jsx'

export default function FoundItems() {
  return (
    <ItemsListPage
      type="FOUND"
      title="Found items"
      subtitle="Things picked up around campus. Is one of them yours?"
      reportPath="/report/found"
      reportLabel="Report found item"
    />
  )
}
