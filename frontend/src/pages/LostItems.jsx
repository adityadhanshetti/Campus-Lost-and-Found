import ItemsListPage from '../components/ItemsListPage.jsx'

export default function LostItems() {
  return (
    <ItemsListPage
      type="LOST"
      title="Lost items"
      subtitle="Things students and staff are looking for. Recognize something? Get in touch."
      reportPath="/report/lost"
      reportLabel="Report lost item"
    />
  )
}
