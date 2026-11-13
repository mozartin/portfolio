import TemplatePreviewFrame from './TemplatePreviewFrame';

export default function TemplatePickerThumb({ template, touring = false }) {
    return <TemplatePreviewFrame template={template} touring={touring} />;
}
