import StackRow from "./StackRow";

export default function StackDisplay({
  visibleStack,
  stackViewOffset,
  highestNonZeroRegister,
  needsTruncation,
}) {
  // Generate register labels based on view offset
  const getRegisterLabel = (index) => {
    return `R${stackViewOffset + index + 1}`;
  };

  return (
    <div className="select-none">
      {/* Stack rows (displayed in reverse order: R5, R4, R3, R2, R1) */}
      <div className="space-y-0">
        {visibleStack
          .slice()
          .reverse()
          .map((value, index) => {
            const actualIndex = visibleStack.length - 1 - index;
            const registerNumber = stackViewOffset + actualIndex + 1;
            return (
              <StackRow
                key={`R${registerNumber}`}
                label={`R${registerNumber}`}
                value={value}
                variant={
                  actualIndex === 0
                    ? "normal"
                    : actualIndex === 1
                      ? "normal"
                      : "dim"
                }
              />
            );
          })}
      </div>
    </div>
  );
}
