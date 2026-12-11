import { Controller, useFormContext, useWatch } from "react-hook-form";
import { IconPencil } from "@tabler/icons-react";
import { MapPicker } from "@/components/map/map-picker";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { ArtworkInput, ArtworkValues } from "@/lib/validations/artwork";

type ArtworkLocationFieldsProps = {
  isEditable: boolean;
  showEditButton: boolean;
  onEditClick: () => void;
};

// Leerer oder ungültiger String → keine Position auf der Karte
function toCoordinate(value?: string): number | undefined {
  return value && !Number.isNaN(Number(value)) ? Number(value) : undefined;
}

const COORDINATE_FIELDS = [
  { name: "latitude", label: "Latitude", placeholder: "Lat. e.g. 52.520008" },
  {
    name: "longitude",
    label: "Longitude",
    placeholder: "Long. e.g. 13.404954",
  },
] as const;

export function ArtworkLocationFields({
  isEditable,
  showEditButton,
  onEditClick,
}: ArtworkLocationFieldsProps) {
  // Gleiche Generics wie useForm im ArtworkForm, damit die Feldnamen typgeprüft sind
  const { control, setValue } = useFormContext<
    ArtworkInput,
    unknown,
    ArtworkValues
  >();

  // useWatch statt form.watch: Nur dieser Block rendert bei Koordinaten-Änderungen neu,
  // nicht das ganze Formular (inkl. Bild-Upload)
  const [latitude, longitude] = useWatch({
    control,
    name: ["latitude", "longitude"],
  });

  function handleMapChange({ lat, lng }: { lat: number; lng: number }) {
    const options = { shouldValidate: true, shouldDirty: true };
    setValue("latitude", lat.toFixed(6), options);
    setValue("longitude", lng.toFixed(6), options);
  }

  return (
    <>
      <Field>
        <div className="flex items-center justify-between gap-3">
          <FieldLabel className="text-xl">Location</FieldLabel>

          {showEditButton ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 px-2"
              onClick={onEditClick}
            >
              <IconPencil className="h-4 w-4" />
              <span className="ml-1 text-xs">Edit</span>
            </Button>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {COORDINATE_FIELDS.map(({ name, label, placeholder }) => (
            <Controller
              key={name}
              name={name}
              control={control}
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <FieldLabel
                    htmlFor={field.name}
                    className="hidden text-xs text-muted-foreground"
                  >
                    {label}
                  </FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    type="text"
                    value={field.value ?? ""}
                    aria-invalid={fieldState.invalid}
                    placeholder={placeholder}
                    disabled={!isEditable}
                    className="bg-gray-800! text-lg!"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </div>
              )}
            />
          ))}
        </div>

        <FieldDescription className="text-base">
          {showEditButton
            ? "Geo coordinates were extracted automatically from the uploaded image. Click Edit to adjust the location manually."
            : "Enter latitude and longitude manually or select a position on the map."}
        </FieldDescription>
      </Field>

      <Field>
        <FieldLabel className="text-xl">Map</FieldLabel>

        <MapPicker
          latitude={toCoordinate(latitude)}
          longitude={toCoordinate(longitude)}
          disabled={!isEditable}
          scrollZoom={isEditable}
          keyboard={!isEditable}
          onChange={handleMapChange}
        />

        <FieldDescription className="text-base">
          {isEditable
            ? "Tap or click on the map to select a location."
            : "Map location is currently locked because coordinates were extracted automatically from the image."}
        </FieldDescription>
      </Field>
    </>
  );
}
