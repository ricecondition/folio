const TestApiPage = () => {
  return (
      <iframe className="flex h-full w-full"
        src={window.location.origin.toString() + '/scalar'}
        title="Embedded Example Website"
        loading="lazy"
        referrerPolicy="no-referrer"
      />
  )
};

export default TestApiPage;
