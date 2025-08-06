export default function QuestionnaireCard({ questionnaire, onClick }) {
  return (
    <div
      className="border rounded shadow hover:shadow-lg cursor-pointer overflow-hidden"
      onClick={onClick}
    >
      <img
        src={questionnaire.imageUrl || '/images/placeholder.jpg'}
        alt={questionnaire.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold">{questionnaire.title}</h2>
        <p className="text-sm text-gray-500">
          {questionnaire.isPaid ? 'پولی' : 'رایگان'}
        </p>
      </div>
    </div>
  )
}
